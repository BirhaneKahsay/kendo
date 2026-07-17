import {
  Chart,
  ChartSeries,
  ChartSeriesItem,
  ChartTitle,
  ChartLegend,
  ChartSeriesLabels,
  ChartTooltip,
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

export default function KendoChartPage() {
  return (
    <div>
      <h2>Kendo React Charts</h2>
      <Chart style={{ height: 400 }}>
        <ChartTitle text="Product Categories" />
        <ChartLegend position="bottom" />
        <ChartSeries>
          <ChartSeriesItem type="pie" data={chartData} categoryField="category" field="value">
            <ChartSeriesLabels visible content={(e) => e.category} />
            <ChartTooltip visible />
          </ChartSeriesItem>
        </ChartSeries>
      </Chart>
    </div>
  );
}
