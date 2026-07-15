import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-community";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import { products } from "../data/sampleData";

ModuleRegistry.registerModules([AllCommunityModule]);

const columnDefs: ColDef[] = [
  { field: "id", headerName: "ID" },
  { field: "name", headerName: "Product Name" },
  { field: "category", headerName: "Category" },
  { field: "price", headerName: "Price" },
  { field: "quantity", headerName: "Qty" },
  { field: "inStock", headerName: "In Stock" },
];

export default function AgGridPage() {
  return (
    <div>
      <h2>AG Grid</h2>
      <div style={{ height: 500 }}>
        <AgGridReact
          rowData={products}
          columnDefs={columnDefs}
        />
      </div>
    </div>
  );
}
