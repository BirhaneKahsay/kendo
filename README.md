# Kendo UI vs AG Grid

A React + TypeScript + Vite project comparing Kendo UI and AG Grid implementations across data grid, charting, and data visualization features.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Pages

| Page | Route | Description |
|------|-------|-------------|
| `KendoGridPage.tsx` | `/kendo-grid` | Kendo React Grid with columns, sorting, filtering, and paging |
| `AgGridPage.tsx` | `/ag-grid` | AG Grid with columns, sorting, filtering, and paging |
| `KendoChartPage.tsx` | `/kendo-chart` | Kendo React Charts pie chart |
| `AgChartPage.tsx` | `/ag-chart` | AG Charts pie chart |

## What Changed

### KendoGridPage.tsx
- Added `GridColumn` components for ID, Product Name, Category, Price, Qty, and In Stock
- Enabled sorting via `sortable` on Product Name and Price columns
- Enabled filtering via `filterable` on Category column
- Enabled paging with `pageable={{ pageSize: 10 }}`
- Added `autoProcessData` so the Grid internally handles sorting/filtering/paging state changes
- Added `dataItemKey="id"` for stable row identity during paging

### AgGridPage.tsx
- Added `sortable: true` on Product Name and Price columns
- Added `filter: true` on Category column
- Added `pagination` and `paginationPageSize={10}` to the Grid

### KendoChartPage.tsx
- Replaced placeholder with a complete Pie Chart using `ChartSeriesItem type="pie"`
- Mapped `categoryField="category"` and `field="value"` from `chartData`
- Added `<ChartTitle text="Product Categories" />`
- Added `<ChartLegend position="bottom" />`
- Added `<ChartSeriesLabels visible content={(e) => e.category} />`
- Added `<ChartTooltip visible />`

### AgChartPage.tsx
- Replaced placeholder `pieOptions` with a complete polar chart configuration
- Set `title.text` to `"Product Categories"`
- Set `legend.position` to `"bottom"`
- Enabled `tooltip.enabled` globally and on the series
- Configured `series[0]` as `type: "pie"` with `angleKey: "value"` and `calloutLabelKey: "category"`
- Enabled `calloutLabel.visible` to show category labels on each slice

## Tech Stack

- React 19 + TypeScript + Vite
- `@progress/kendo-react-grid` + `@progress/kendo-react-charts`
- `ag-grid-react` + `ag-charts-react`
