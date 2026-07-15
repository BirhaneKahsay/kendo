import {
  Chart,
} from "@progress/kendo-react-charts";

import "@progress/kendo-theme-default/dist/all.css";
import type { ChartDataItem } from "../data/sampleData";

export const chartData: ChartDataItem[] = [
  { category: "Beverages", value: 37 },
  { category: "Condiments", value: 25 },
  { category: "Dairy Products", value: 18 },
  { category: "Seafood", value: 14 },
  { category: "Confections", value: 12 },
  { category: "Meat/Poultry", value: 8 },
  { category: "Produce", value: 6 },
];

/**
 * Task 1 — Display a Pie Chart
 * Render a Pie Chart using the chartData dataset.
 * Map "category" as the category field and "value" as the value field.
 * Docs: https://www.telerik.com/kendo-react-ui/components/charts/series-types/pie
 *
 * Task 2 — Add a Chart Title
 * Display the title: "Product Categories"
 * Docs: https://www.telerik.com/kendo-react-ui/components/charts/chart/elements/titles
 *
 * Task 3 — Position the Legend
 * Display the legend at the bottom of the chart.
 * Docs: https://www.telerik.com/kendo-react-ui/components/charts/chart/elements/legend
 *
 * Task 4 — Display Labels
 * Display labels on every slice showing the category name.
 * Docs: https://www.telerik.com/kendo-react-ui/components/charts/chart/elements/labels
 *
 * Task 5 — Enable Tooltip
 * Show a tooltip with category and value on hover.
 * Docs: https://www.telerik.com/kendo-react-ui/components/charts/chart/elements/tooltip
 */

export default function KendoChartPage() {
  return (
    <div>
      <h2>Kendo React Charts</h2>
      <Chart style={{ height: 400 }}>
        {/* TO DO */}
      </Chart>
    </div>
  );
}
