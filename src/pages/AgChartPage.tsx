import { AgCharts } from "ag-charts-react";
import type { AgChartOptions } from "ag-charts-community";
import { ModuleRegistry, AllCommunityModule } from "ag-charts-community";
import { chartData } from "../data/sampleData";

ModuleRegistry.registerModules([AllCommunityModule]);

/**
 * Task 1 — Display a Pie Chart
 * Render a Pie Chart using the chartData dataset.
 * Map "category" as the angle key and "value" as the angle value.
 * Docs: https://www.ag-grid.com/charts/react/pie-series/
 *
 * Task 2 — Add a Chart Title
 * Display the title: "Product Categories"
 * Docs: https://www.ag-grid.com/charts/react/title/
 *
 * Task 3 — Position the Legend
 * Display the legend at the bottom of the chart.
 * Docs: https://www.ag-grid.com/charts/react/legend/
 *
 * Task 4 — Display Labels
 * Display labels on every slice showing the category name.
 * Docs: https://www.ag-grid.com/charts/react/pie-series/#labels
 *
 * Task 5 — Enable Tooltip
 * Show a tooltip with category and value on hover.
 * Docs: https://www.ag-grid.com/charts/react/tooltips/
 */

export default function AgChartPage() {
  const pieOptions: AgChartOptions = {
    data: chartData,
    title: {
      text: "Product Categories",
    },
    legend: {
      position: "bottom",
    },
    tooltip: {
      enabled: true,
    },
    series: [
      {
        type: "pie",
        angleKey: "value",
        calloutLabelKey: "category",
        calloutLabel: {
          visible: true,
        },
        tooltip: {
          enabled: true,
        },
      },
    ],
  };

  return (
    <div>
      <h2>AG Charts</h2>
      <AgCharts options={pieOptions} style={{ height: 400 }} />
    </div>
  );
}
