import { AgCharts } from "ag-charts-react";
import type { AgChartOptions } from "ag-charts-community";
import { ModuleRegistry, AllCommunityModule } from "ag-charts-community";
import { chartData } from "../data/sampleData";

ModuleRegistry.registerModules([AllCommunityModule]);

export default function AgChartPage() {
  const pieOptions: AgChartOptions = {
    // TO DO
  };

  return (
    <div>
      <h2>AG Charts</h2>
      <AgCharts options={pieOptions} style={{ height: 400 }} />
    </div>
  );
}
