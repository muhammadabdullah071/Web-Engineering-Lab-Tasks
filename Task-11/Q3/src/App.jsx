import { useEffect, useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  clearCart,
  decreaseQuantity,
  removeFromCart,
} from "./cartSlice.js";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const categories = ["All categories", "Electronics", "Clothing", "Accessories"];

function ProductName({ product }) {
  return (
    <div className="product-cell">
      <div className={`product-art product-art--${product.tone}`} aria-hidden="true">
        {product.icon}
      </div>
      <div className="product-copy">
        <span className="product-id">NO. {product.id}</span>
        <strong>{product.name}</strong>
        <span className="product-description">{product.description}</span>
      </div>
    </div>
  );
}

function App() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [sorting, setSorting] = useState([]);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("/products", { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`The product service responded with ${response.status}.`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("The product service returned data in an unexpected format.");
        }
        setProducts(data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "Please check your connection and try again.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [retryCount]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return products.filter((product) => {
      const matchesName = product.name.toLocaleLowerCase().includes(query);
      const matchesCategory = category === categories[0] || product.category === category;
      return matchesName && matchesCategory;
    });
  }, [products, search, category]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const columns = useMemo(
    () => [
      {
        id: "product",
        accessorKey: "name",
        header: "Product",
        cell: ({ row }) => <ProductName product={row.original} />,
      },
      {
        accessorKey: "category",
        header: "Category",
        cell: ({ getValue }) => <span className="category-chip">{getValue()}</span>,
      },
      {
        accessorKey: "price",
        header: "Price",
        cell: ({ getValue }) => <span className="table-price">{currency.format(getValue())}</span>,
      },
      {
        id: "action",
        header: "",
        enableSorting: false,
        cell: ({ row }) => (
          <button
            className="add-button"
            type="button"
            onClick={() => dispatch(addToCart(row.original))}
            aria-label={`Add ${row.original.name} to cart`}
          >
            Add <span aria-hidden="true">+</span>
          </button>
        ),
      },
    ],
    [dispatch],
  );

  const table = useReactTable({
    data: filteredProducts,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="/" aria-label="Fieldnotes Supply home">
          <span className="wordmark-icon" aria-hidden="true">f.</span>
          <span>fieldnotes<span className="wordmark-light"> supply</span></span>
        </a>
        <div className="topbar-right">
          <span className="api-status"><span className="status-dot" /> LIVE CATALOG</span>
          <a className="cart-link" href="#cart">
            Your bag <span className="cart-count" aria-live="polite">{cartCount}</span>
          </a>
        </div>
      </header>

      <main>
        <section className="intro-section">
          <div className="intro-copy">
            <p className="eyebrow"><span>THE EVERYDAY EDIT</span><span>—</span> GOODS WITH GOOD INTENTIONS</p>
            <h1>Find your<br /><span>favorite things.</span></h1>
            <p className="intro-description">
              Thoughtful pieces for work, weekends, and everything in between.
              Take a look around.
            </p>
          </div>
          <div className="intro-stamp" aria-label="Curated with care">
            <span>CURATED</span>
            <span className="stamp-star">✳</span>
            <span>WITH CARE</span>
          </div>
        </section>

        <section className="catalog-layout" aria-label="Product catalog and shopping cart">
          <div className="catalog">
            <div className="catalog-heading">
              <div>
                <p className="section-label">THE SHOP</p>
                <h2>Good things, gathered.</h2>
              </div>
              {!loading && !error && (
                <span className="results-count">
                  {filteredProducts.length.toString().padStart(2, "0")} <span>ITEMS</span>
                </span>
              )}
            </div>

            <div className="filter-bar">
              <label className="search-field">
                <span className="search-icon" aria-hidden="true">⌕</span>
                <span className="visually-hidden">Search by product name</span>
                <input
                  type="search"
                  placeholder="Search the collection"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
                {search && (
                  <button
                    className="clear-search"
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearch("")}
                  >×</button>
                )}
              </label>
              <label className="category-select">
                <span className="visually-hidden">Filter by category</span>
                <select value={category} onChange={(event) => setCategory(event.target.value)}>
                  {categories.map((option) => <option key={option}>{option}</option>)}
                </select>
                <span className="select-chevron" aria-hidden="true">⌄</span>
              </label>
            </div>

            <div className="table-wrap">
              {loading ? (
                <div className="feedback-panel" role="status">
                  <span className="loader" />
                  <strong>Gathering the good things…</strong>
                  <span>Connecting to the product collection.</span>
                </div>
              ) : error ? (
                <div className="feedback-panel feedback-panel--error" role="alert">
                  <span className="feedback-symbol">!</span>
                  <strong>We couldn’t load the collection.</strong>
                  <span>{error}</span>
                  <button className="retry-button" type="button" onClick={() => setRetryCount((count) => count + 1)}>
                    Try again <span aria-hidden="true">↗</span>
                  </button>
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="feedback-panel">
                  <span className="feedback-symbol">⌕</span>
                  <strong>No products found</strong>
                  <span>Try another search or choose a different category.</span>
                  <button
                    className="retry-button"
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setCategory(categories[0]);
                    }}
                  >
                    Clear filters <span aria-hidden="true">↗</span>
                  </button>
                </div>
              ) : (
                <table className="product-table">
                  <thead>
                    {table.getHeaderGroups().map((headerGroup) => (
                      <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                          <th key={header.id} scope="col">
                            {header.isPlaceholder ? null : (
                              <button
                                className={`header-button${header.column.getCanSort() ? " header-button--sortable" : ""}`}
                                type="button"
                                onClick={header.column.getToggleSortingHandler()}
                                disabled={!header.column.getCanSort()}
                              >
                                {flexRender(header.column.columnDef.header, header.getContext())}
                                {header.column.getCanSort() && (
                                  <span className="sort-indicator" aria-hidden="true">
                                    {header.column.getIsSorted() === "asc"
                                      ? "↑"
                                      : header.column.getIsSorted() === "desc"
                                        ? "↓"
                                        : "↕"}
                                  </span>
                                )}
                              </button>
                            )}
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>
                  <tbody>
                    {table.getRowModel().rows.map((row) => (
                      <tr key={row.id}>
                        {row.getVisibleCells().map((cell) => (
                          <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            {!loading && !error && (
              <div className="catalog-footnote">
                <span>SHOWING {filteredProducts.length} OF {products.length} FINDS</span>
                <span>MADE TO BE KEPT <span className="tiny-star">✳</span></span>
              </div>
            )}
          </div>

          <aside className="cart-panel" id="cart" aria-label="Shopping cart">
            <div className="cart-panel-heading">
              <div>
                <p className="section-label">YOUR BAG <span className="bag-sparkle">✳</span></p>
                <h2>A few good things.</h2>
              </div>
              <span className="bag-count">{cartCount.toString().padStart(2, "0")}</span>
            </div>

            {cartItems.length === 0 ? (
              <div className="empty-cart">
                <span className="empty-cart-icon" aria-hidden="true">♡</span>
                <strong>Your bag is taking a breather.</strong>
                <span>Add something lovely to get started.</span>
              </div>
            ) : (
              <div className="cart-items">
                {cartItems.map((item) => (
                  <article className="cart-item" key={item.id}>
                    <div className={`cart-item-art product-art--${item.tone}`} aria-hidden="true">{item.icon}</div>
                    <div className="cart-item-main">
                      <strong>{item.name}</strong>
                      <span>{currency.format(item.price)} each</span>
                      <div className="quantity-controls" aria-label={`Quantity for ${item.name}`}>
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => dispatch(decreaseQuantity(item.id))}
                        >−</button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => dispatch(addToCart(item))}
                        >+</button>
                      </div>
                    </div>
                    <div className="cart-item-end">
                      <strong>{currency.format(item.price * item.quantity)}</strong>
                      <button
                        className="remove-button"
                        type="button"
                        onClick={() => dispatch(removeFromCart(item.id))}
                        aria-label={`Remove ${item.name} from cart`}
                      >Remove</button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="cart-summary">
              <div className="subtotal-row">
                <span>Subtotal</span>
                <strong aria-live="polite">{currency.format(cartTotal)}</strong>
              </div>
              <p>Shipping and any applicable taxes are calculated at checkout.</p>
              {cartItems.length > 0 && (
                <button className="clear-cart-button" type="button" onClick={() => dispatch(clearCart())}>
                  Clear bag
                </button>
              )}
            </div>
            <div className="cart-note"><span>✳</span> GOOD CHOICES, MADE TO LAST</div>
          </aside>
        </section>
      </main>

      <footer className="page-footer">
        <span>FIELDNOTES SUPPLY © 2025</span>
        <span>MADE FOR THE EVERYDAY <span className="tiny-star">✳</span></span>
        <span>PRODUCTS PROVIDED BY <code>GET /products</code></span>
      </footer>
    </div>
  );
}

export default App;
