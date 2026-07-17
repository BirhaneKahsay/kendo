import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-community";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import { products } from "../data/sampleData";

ModuleRegistry.registerModules([AllCommunityModule]);

/**
 * Task 1 — Define Columns
 * Display columns: ID, Product Name, Category, Price, Qty, In Stock.
 * Docs: https://www.ag-grid.com/react-data-grid/column-definitions/
 *
 * Task 2 — Enable Sorting
 * Enable sorting for the "Product Name" and "Price" columns.
 * Docs: https://www.ag-grid.com/react-data-grid/row-sorting/
 *
 * Task 3 — Enable Filtering
 * Enable filtering for the "Category" column.
 * Docs: https://www.ag-grid.com/react-data-grid/filtering/
 *
 * Task 4 — Enable Paging
 * Enable paging with 10 items per page.
 * Docs: https://www.ag-grid.com/react-data-grid/row-pagination/
 */

const columnDefs: ColDef[] = [
  { field: "id", headerName: "ID" },
  { field: "name", headerName: "Product Name", sortable: true, filter: false },
  { field: "category", headerName: "Category", filter: true, sortable: false },
  { field: "price", headerName: "Price", sortable: true, filter: false },
  { field: "quantity", headerName: "Qty", sortable: false, filter: false },
  { field: "inStock", headerName: "In Stock", sortable: false, filter: false },
];

export default function AgGridPage() {
  return (
    <div>
      <h2>AG Grid</h2>
      <div style={{ height: 500 }}>
        <AgGridReact
          rowData={products}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={10}
        />
      </div>
    </div>
  );
}
