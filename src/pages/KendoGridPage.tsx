import { Grid } from "@progress/kendo-react-grid";
import { products } from "../data/sampleData";

import "@progress/kendo-theme-default/dist/all.css";

/**
 * Task 1 — Define Columns
 * Display columns: ID, Product Name, Category, Price, Qty, In Stock.
 * Docs: https://www.telerik.com/kendo-react-ui/components/grid/columns
 *
 * Task 2 — Enable Sorting
 * Enable sorting for the "Product Name" and "Price" columns.
 * Docs: https://www.telerik.com/kendo-react-ui/components/grid/sorting
 *
 * Task 3 — Enable Filtering
 * Enable filtering for the "Category" column.
 * Docs: https://www.telerik.com/kendo-react-ui/components/grid/filtering
 *
 * Task 4 — Enable Paging
 * Enable paging with 10 items per page.
 * Docs: https://www.telerik.com/kendo-react-ui/components/grid/paging
 */

export default function KendoGridPage() {
  return (
    <div>
      <h2>Kendo React Grid</h2>
      <Grid data={products} style={{ height: "500px" }}>
        {/* To Do */}
      </Grid>
    </div>
  );
}
