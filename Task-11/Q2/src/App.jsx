import { useEffect, useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

const categories = ["All categories", "Electronics", "Clothing", "Accessories"];
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function App() {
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
        if (!response.ok) throw new Error(`The product service responded with ${response.status}.`);
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("The product service returned an unexpected response.");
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
    return products.filter((product) => (
      product.name.toLocaleLowerCase().includes(query)
      && (category === categories[0] || product.category === category)
    ));
  }, [products, search, category]);

  const columns = useMemo(() => [
    {
      accessorKey: "name",
      header: "Product",
      cell: ({ row }) => (
        <div className="product-cell">
          <span className={`product-art product-art--${row.original.tone}`} aria-hidden="true">{row.original.icon}</span>
          <span><small className="product-id">NO. {row.original.id}</small><strong>{row.original.name}</strong><small className="description">{row.original.description}</small></span>
        </div>
      ),
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ getValue }) => <span className="category-chip">{getValue()}</span>,
    },
    {
      accessorKey: "price",
      header: "Price",
      cell: ({ getValue }) => <strong className="price">{currency.format(getValue())}</strong>,
    },
  ], []);

  const table = useReactTable({
    data: filteredProducts,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="wordmark" href="/" aria-label="Fieldnotes Supply home"><span className="mark">f.</span> fieldnotes <span className="wordmark-light">supply</span></a>
        <span className="api-status"><span className="status-dot" /> LIVE COLLECTION</span>
      </header>
      <main>
        <section className="hero">
          <p className="eyebrow">QUESTION 02 <span>—</span> SEARCH & DISCOVER</p>
          <h1>Find your<br /><span>favorite things.</span></h1>
          <p className="lede">A thoughtful collection, ready to explore. Search a name or browse by category.</p>
        </section>
        <section className="catalog-card" aria-label="Searchable product catalog">
          <div className="card-heading">
            <div><p className="section-label">THE SHOP</p><h2>Good things, gathered.</h2></div>
            {!loading && !error && <span className="item-count">{filteredProducts.length.toString().padStart(2, "0")} <small>FINDS</small></span>}
          </div>
          <div className="filters">
            <label className="search-field">
              <span aria-hidden="true">⌕</span>
              <span className="visually-hidden">Search by product name</span>
              <input type="search" placeholder="Search the collection" value={search} onChange={(event) => setSearch(event.target.value)} />
              {search && <button type="button" onClick={() => setSearch("")} aria-label="Clear search">×</button>}
            </label>
            <label className="category-field">
              <span className="visually-hidden">Filter by category</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((option) => <option key={option}>{option}</option>)}
              </select>
              <span className="chevron" aria-hidden="true">⌄</span>
            </label>
          </div>
          <div className="table-scroll">
            {loading ? (
              <div className="feedback" role="status"><span className="loader" /><strong>Gathering the good things…</strong><small>Connecting to the product service.</small></div>
            ) : error ? (
              <div className="feedback" role="alert"><span className="feedback-symbol">!</span><strong>We couldn’t load the collection.</strong><small>{error}</small><button className="retry-button" type="button" onClick={() => setRetryCount((count) => count + 1)}>Try again ↗</button></div>
            ) : filteredProducts.length === 0 ? (
              <div className="feedback"><span className="feedback-symbol">⌕</span><strong>No products found</strong><small>Try another search or choose a different category.</small><button className="retry-button" type="button" onClick={() => { setSearch(""); setCategory(categories[0]); }}>Clear filters ↗</button></div>
            ) : (
              <table>
                <thead>{table.getHeaderGroups().map((group) => (
                  <tr key={group.id}>{group.headers.map((header) => (
                    <th key={header.id} scope="col">
                      <button className="header-button" type="button" onClick={header.column.getToggleSortingHandler()}>
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        <span aria-hidden="true">{header.column.getIsSorted() === "asc" ? "↑" : header.column.getIsSorted() === "desc" ? "↓" : "↕"}</span>
                      </button>
                    </th>
                  ))}</tr>
                ))}</thead>
                <tbody>{table.getRowModel().rows.map((row) => (
                  <tr key={row.id}>{row.getVisibleCells().map((cell) => (
                    <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                  ))}</tr>
                ))}</tbody>
              </table>
            )}
          </div>
          {!loading && !error && <div className="source-note"><span>SHOWING {filteredProducts.length} OF {products.length} FINDS</span><span>DATA FROM <code>GET /products</code></span></div>}
        </section>
      </main>
      <footer>FIELDNOTES SUPPLY <span>/</span> SEARCH, FILTER, FIND YOUR THING</footer>
    </div>
  );
}

export default App;
