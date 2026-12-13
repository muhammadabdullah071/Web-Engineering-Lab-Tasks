import { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { products } from "./products.js";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function ProductTable({ table }) {
  const rows = table.getRowModel().rows;
  return (
    <div className="table-scroll">
      <table>
        <thead>{table.getHeaderGroups().map((group) => (
          <tr key={group.id}>{group.headers.map((header) => {
            const sorted = header.column.getIsSorted();
            return (
              <th key={header.id} aria-sort={sorted ? (sorted === "asc" ? "ascending" : "descending") : "none"}>
                {header.isPlaceholder ? null : header.column.getCanSort() ? (
                  <button className="sort-button" onClick={header.column.getToggleSortingHandler()} aria-label={`Sort by ${header.column.id}${sorted ? `, currently ${sorted === "asc" ? "ascending" : "descending"}` : ""}`}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    <span className={`sort-indicator ${sorted ? "sort-indicator--active" : ""}`} aria-hidden="true">{sorted === "asc" ? "↑" : sorted === "desc" ? "↓" : "↕"}</span>
                  </button>
                ) : flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            );
          })}</tr>
        ))}</thead>
        <tbody>
          {rows.length ? rows.map((row) => (
            <tr key={row.id}>{row.getVisibleCells().map((cell) => <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>
          )) : <tr><td className="empty-cell" colSpan={table.getVisibleLeafColumns().length}><span className="empty-icon">⌕</span><strong>No products found</strong><span>Try a different product name or category.</span></td></tr>}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [globalFilter, setGlobalFilter] = useState("");
  const columns = useMemo(() => [
    { accessorKey: "id", header: "Product ID", cell: (info) => <span className="product-id">{info.getValue()}</span> },
    { accessorKey: "name", header: "Product", cell: ({ row }) => <span className="product-name">{row.original.name}</span> },
    { accessorKey: "category", header: "Category" },
    { accessorKey: "price", header: "Price", cell: (info) => <span className="price">{currency.format(info.getValue())}</span> },
    { accessorKey: "inStock", header: "Stock status", cell: (info) => <span className={`stock ${info.getValue() ? "stock--available" : "stock--out"}`}><span className="stock-dot" />{info.getValue() ? "In stock" : "Out of stock"}</span> },
  ], []);
  const table = useReactTable({
    data: products,
    columns,
    defaultColumn: { sortDescFirst: false },
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: (row, _columnId, filterValue) => `${row.original.name} ${row.original.category}`.toLowerCase().includes(String(filterValue).toLowerCase().trim()),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });
  const visibleCount = table.getFilteredRowModel().rows.length;

  return (
    <main className="app-shell">
      <header className="topbar"><a className="brand" href="#" aria-label="Northstar home"><span className="brand-mark">N</span> northstar<span className="brand-divider">/</span><span className="brand-area">Inventory</span></a><span className="topbar-label"><span className="topbar-dot" /> SAMPLE WORKSPACE</span></header>
      <section className="content">
        <div className="breadcrumb">Workspace <span>/</span> Catalog <span>/</span> Products</div>
        <div className="page-heading"><div><p className="eyebrow">CATALOG MANAGEMENT</p><h1>Products</h1><p className="subtitle">Find and organize products in your catalog.</p></div><span className="dataset-badge"><span /> Live table</span></div>
        <div className="summary-card"><div className="summary-icon" aria-hidden="true">▦</div><div><span className="summary-label">MATCHING PRODUCTS</span><strong>{visibleCount}</strong></div><span className="summary-note">of {products.length} total products</span></div>
        <section className="table-card" aria-label="Product inventory">
          <div className="table-card-heading"><div><h2>All products</h2><p>Sort any column or search by product name and category.</p></div><span className="record-count">{visibleCount} {visibleCount === 1 ? "record" : "records"}</span></div>
          <div className="table-toolbar"><label className="search-field"><span className="search-icon" aria-hidden="true">⌕</span><input type="search" value={globalFilter ?? ""} onChange={(event) => setGlobalFilter(event.target.value)} placeholder="Search products or categories..." aria-label="Search products by name or category" />{globalFilter && <button className="clear-search" onClick={() => setGlobalFilter("")} aria-label="Clear search">×</button>}</label><span className="search-hint">Search by name or category</span></div>
          <ProductTable table={table} />
          <div className="table-footnote"><span className="footnote-mark">i</span> Select a column heading to change the sort order.</div>
        </section>
        <footer className="page-footer"><span>DATA TABLES <span>/</span> QUESTION 02</span><span>Built with React &amp; TanStack Table</span></footer>
      </section>
    </main>
  );
}
