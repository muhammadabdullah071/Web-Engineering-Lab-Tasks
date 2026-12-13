import { useMemo } from "react";
import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { products } from "./products.js";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function App() {
  const columns = useMemo(
    () => [
      { accessorKey: "id", header: "Product ID", cell: (info) => <span className="product-id">{info.getValue()}</span> },
      {
        accessorKey: "name",
        header: "Product",
        cell: ({ row }) => <span className="product-name">{row.original.name}</span>,
      },
      { accessorKey: "category", header: "Category" },
      { accessorKey: "price", header: "Price", cell: (info) => <span className="price">{currency.format(info.getValue())}</span> },
      {
        accessorKey: "inStock",
        header: "Stock status",
        cell: (info) => (
          <span className={`stock ${info.getValue() ? "stock--available" : "stock--out"}`}>
            <span className="stock-dot" />{info.getValue() ? "In stock" : "Out of stock"}
          </span>
        ),
      },
    ],
    [],
  );
  const table = useReactTable({ data: products, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Northstar home"><span className="brand-mark">N</span> northstar<span className="brand-divider">/</span><span className="brand-area">Inventory</span></a>
        <span className="topbar-label"><span className="topbar-dot" /> SAMPLE WORKSPACE</span>
      </header>
      <section className="content">
        <div className="breadcrumb">Workspace <span>/</span> Catalog <span>/</span> Products</div>
        <div className="page-heading">
          <div><p className="eyebrow">CATALOG MANAGEMENT</p><h1>Products</h1><p className="subtitle">A clear view of everything in your catalog.</p></div>
          <span className="dataset-badge"><span /> Static dataset</span>
        </div>
        <div className="summary-card">
          <div className="summary-icon" aria-hidden="true">▦</div>
          <div><span className="summary-label">TOTAL PRODUCTS</span><strong>{products.length}</strong></div>
          <span className="summary-note">Across {new Set(products.map((product) => product.category)).size} categories</span>
        </div>
        <section className="table-card" aria-label="Product inventory">
          <div className="table-card-heading"><div><h2>All products</h2><p>Browse the complete product catalog.</p></div><span className="record-count">{products.length} records</span></div>
          <div className="table-scroll">
            <table>
              <thead>{table.getHeaderGroups().map((group) => <tr key={group.id}>{group.headers.map((header) => <th key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>)}</tr>)}</thead>
              <tbody>{table.getRowModel().rows.map((row) => <tr key={row.id}>{row.getVisibleCells().map((cell) => <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <div className="table-footnote"><span className="footnote-mark">i</span> Showing the complete static product dataset.</div>
        </section>
        <footer className="page-footer"><span>DATA TABLES <span>/</span> QUESTION 01</span><span>Built with React &amp; TanStack Table</span></footer>
      </section>
    </main>
  );
}
