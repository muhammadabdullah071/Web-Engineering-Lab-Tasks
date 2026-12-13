import { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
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
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });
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
    state: { globalFilter, pagination },
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    globalFilterFn: (row, _columnId, filterValue) => `${row.original.name} ${row.original.category}`.toLowerCase().includes(String(filterValue).toLowerCase().trim()),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });
  const filteredCount = table.getFilteredRowModel().rows.length;
  const pageCount = Math.max(1, table.getPageCount());
  const firstResult = filteredCount === 0 ? 0 : pagination.pageIndex * pagination.pageSize + 1;
  const lastResult = Math.min((pagination.pageIndex + 1) * pagination.pageSize, filteredCount);

  return (
    <main className="app-shell">
      <header className="topbar"><a className="brand" href="#" aria-label="Northstar home"><span className="brand-mark">N</span> northstar<span className="brand-divider">/</span><span className="brand-area">Inventory</span></a><span className="topbar-label"><span className="topbar-dot" /> SAMPLE WORKSPACE</span></header>
      <section className="content">
        <div className="breadcrumb">Workspace <span>/</span> Catalog <span>/</span> Products</div>
        <div className="page-heading"><div><p className="eyebrow">CATALOG MANAGEMENT</p><h1>Products</h1><p className="subtitle">Find, organize, and explore your product catalog.</p></div><span className="dataset-badge"><span /> Live table</span></div>
        <div className="summary-card"><div className="summary-icon" aria-hidden="true">▦</div><div><span className="summary-label">MATCHING PRODUCTS</span><strong>{filteredCount}</strong></div><span className="summary-note">of {products.length} total products</span></div>
        <section className="table-card" aria-label="Product inventory">
          <div className="table-card-heading"><div><h2>All products</h2><p>Search, sort, and page through your catalog.</p></div><span className="record-count">{filteredCount} {filteredCount === 1 ? "record" : "records"}</span></div>
          <div className="table-toolbar"><label className="search-field"><span className="search-icon" aria-hidden="true">⌕</span><input type="search" value={globalFilter ?? ""} onChange={(event) => setGlobalFilter(event.target.value)} placeholder="Search products or categories..." aria-label="Search products by name or category" />{globalFilter && <button className="clear-search" onClick={() => setGlobalFilter("")} aria-label="Clear search">×</button>}</label><span className="search-hint">Search by name or category</span></div>
          <ProductTable table={table} />
          <div className="pagination-bar">
            <div className="pagination-info">Showing <strong>{firstResult}–{lastResult}</strong> of <strong>{filteredCount}</strong> products</div>
            <div className="pagination-actions">
              <label className="page-size-label" htmlFor="page-size">Rows</label>
              <select id="page-size" className="page-size-select" value={pagination.pageSize} onChange={(event) => table.setPageSize(Number(event.target.value))} aria-label="Rows per page">
                {[5, 10].map((size) => <option key={size} value={size}>{size}</option>)}
              </select>
              <span className="page-indicator">Page <strong>{Math.min(pagination.pageIndex + 1, pageCount)}</strong> of <strong>{pageCount}</strong></span>
              <div className="page-buttons">
                <button onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()} aria-label="First page" title="First page">«</button>
                <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} aria-label="Previous page" title="Previous page">‹</button>
                <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} aria-label="Next page" title="Next page">›</button>
                <button onClick={() => table.setPageIndex(Math.max(0, table.getPageCount() - 1))} disabled={!table.getCanNextPage()} aria-label="Last page" title="Last page">»</button>
              </div>
            </div>
          </div>
        </section>
        <footer className="page-footer"><span>DATA TABLES <span>/</span> QUESTION 03</span><span>Built with React &amp; TanStack Table</span></footer>
      </section>
    </main>
  );
}
