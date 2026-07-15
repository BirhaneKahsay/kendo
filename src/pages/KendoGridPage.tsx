import { Grid } from "@progress/kendo-react-grid";
import { products } from "../data/sampleData";

import "@progress/kendo-theme-default/dist/all.css";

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
