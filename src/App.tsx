import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import AgGridPage from "./pages/AgGridPage";
import KendoGridPage from "./pages/KendoGridPage";
import AgChartPage from "./pages/AgChartPage";
import KendoChartPage from "./pages/KendoChartPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="nav">
          <h1>Kendo vs AG</h1>
          <div className="nav-links">
            <NavLink to="/kendo-grid">Kendo Grid</NavLink>
            <NavLink to="/ag-grid">AG Grid</NavLink>
            <NavLink to="/kendo-chart">Kendo Chart</NavLink>
            <NavLink to="/ag-chart">AG Chart</NavLink>
          </div>
        </nav>
        <main className="content">
          <Routes>
            <Route path="/" element={<KendoGridPage />} />
            <Route path="/kendo-grid" element={<KendoGridPage />} />
            <Route path="/ag-grid" element={<AgGridPage />} />
            <Route path="/kendo-chart" element={<KendoChartPage />} />
            <Route path="/ag-chart" element={<AgChartPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
