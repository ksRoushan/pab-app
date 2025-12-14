import { useEffect, useState } from "react";
import { fetchDashboard, fetchFilters } from "./api";
import PABChart from "./components/PABChart";
import StatusBadge from "./components/StatusBadge";
import KPICard from "./components/KPICards";
import { fetchCountrySummary } from "./api";
import PlannerTable from "./components/PlannerTable";


const statusColorMap = {
  "Stock Out": "#dc2626",
  "Stock Low": "#f97316",
  "Within Limit": "#16a34a",
  "Excess Stock": "#eab308"
};

export default function App() {
  const [filters, setFilters] = useState(null);
  const [country, setCountry] = useState("");
  const [uc, setUc] = useState("");
  const [data, setData] = useState(null);
  const [tableData, setTableData] = useState([]);


  // Load filter options
  useEffect(() => {
    fetchFilters().then(f => {
      setFilters(f);
      setCountry(f.countries[0]);
      setUc(f.ucs[f.countries[0]][0]);
    });
  }, []);

  // Load dashboard when filters change
  useEffect(() => {
    if (country && uc) {
      fetchDashboard(country, uc).then(setData);
    }
  }, [country, uc]);

  useEffect(() => {
  if (country) {
    fetchCountrySummary(country).then(setTableData);
  }
}, [country]);


  if (!filters || !data) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>PAB Dashboard</h2>

      {/* 🔽 Filters */}
      <div style={{ marginBottom: "20px" }}>
        <label>
          Country:&nbsp;
          <select
            value={country}
            onChange={(e) => {
              const c = e.target.value;
              setCountry(c);
              setUc(filters.ucs[c][0]);
            }}
          >
            {filters.countries.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        &nbsp;&nbsp;

        <label>
          UC:&nbsp;
          <select
            value={uc}
            onChange={(e) => setUc(e.target.value)}
          >
            {filters.ucs[country].map(u => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </label>
      </div>

     {/* KPI CARDS */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "24px"
        }}
      >
        <KPICard
          title="Forward Coverage (With PO)"
          value={data.forward_coverage.with_po}
          color="#2563eb"
        />

        <KPICard
          title="Forward Coverage (Without PO)"
          value={data.forward_coverage.without_po}
          color="#7c3aed"
        />

        <KPICard
          title="Inventory Status"
          value={data.status}
          color={statusColorMap[data.status]}
        />
      </div>


      {/* Chart */}
      <div style={{ background: "#fff", padding: "16px", borderRadius: "8px" }}>
        <h4>PAB Trend (24 Months)</h4>
        <PABChart months={data.months} pab={data.pab} />
      </div>

      <div style={{ marginTop: "32px", background: "#fff", padding: "16px", borderRadius: "8px" }}>
        <h4>Planner View – UC Summary</h4>
        <PlannerTable rows={tableData} />
      </div>


    </div>
  );
}
