import { Grid, GridColumn } from "@progress/kendo-react-grid";
import { products } from "../data/sampleData";

import "@progress/kendo-theme-default/dist/all.css";

export default function KendoGridPage() {
  return (
    <div>
      <h2>Kendo React Grid</h2>
      <Grid
        data={products}
        dataItemKey="id"
        style={{ height: "500px" }}
        sortable
        filterable
        pageable={{ pageSize: 10 }}
        autoProcessData
      >
        <GridColumn field="id" title="ID" sortable={false} filterable={false} />
        <GridColumn field="name" title="Product Name" filterable={false} />
        <GridColumn
          field="category"
          title="Category"
          filterable
          sortable={false}
        />
        <GridColumn field="price" title="Price" filterable={false} />
        <GridColumn
          field="quantity"
          title="Qty"
          sortable={false}
          filterable={false}
        />
        <GridColumn
          field="inStock"
          title="In Stock"
          sortable={false}
          filterable={false}
        />
      </Grid>
    </div>
  );
}
