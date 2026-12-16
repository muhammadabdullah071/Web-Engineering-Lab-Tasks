import { useEffect, useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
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

  const columns = useMemo(() => [
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ getValue }) => <span className="product-id">#{getValue()}</span>,
    },
    {
      accessorKey: "name",
      header: "Product",
      cell: ({ row }) => (
        <div className="product-cell">
          <span className={`product-art product-art--${row.original.tone}`} aria-hidden="true">{row.original.icon}</span>
          <span><strong>{row.original.name}</strong><small>{row.original.description}</small></span>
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
    data: products,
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
        <span className="api-status"><span className="status-dot" /> GET /products</span>
      </header>
      <main>
        <section className="hero">
          <p className="eyebrow">QUESTION 01 <span>—</span> API BINDING</p>
          <h1>A closer look<br /><span>at the collection.</span></h1>
          <p className="lede">A little collection of useful things, fetched fresh from the product service.</p>
        </section>
        <section className="catalog-card" aria-label="Product catalog">
          <div className="card-heading">
            <div><p className="section-label">THE SHOP</p><h2>Product catalog</h2></div>
            {!loading && !error && <span className="item-count">{products.length.toString().padStart(2, "0")} <small>ITEMS</small></span>}
          </div>
          <div className="table-scroll">
            {loading ? (
              <div className="feedback" role="status"><span className="loader" /><strong>Gathering the collection…</strong><small>Connecting to the product service.</small></div>
            ) : error ? (
              <div className="feedback" role="alert"><span className="feedback-symbol">!</span><strong>The catalog is out of reach.</strong><small>{error}</small><button className="retry-button" type="button" onClick={() => setRetryCount((count) => count + 1)}>Try again ↗</button></div>
            ) : products.length === 0 ? (
              <div className="feedback"><span className="feedback-symbol">✳</span><strong>No products are available yet.</strong><small>Check back when the collection is ready.</small></div>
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
          {!loading && !error && <div className="source-note"><span className="status-dot" /> DATA SOURCE <code>GET /products</code><span className="source-tail">A GOOD DAY TO FIND SOMETHING NEW ✳</span></div>}
        </section>
      </main>
      <footer>FIELDNOTES SUPPLY <span>/</span> FRONTEND-BACKEND INTEGRATION</footer>
    </div>
  );
}

export default App;
