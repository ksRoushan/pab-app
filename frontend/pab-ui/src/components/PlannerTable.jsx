export default function PlannerTable({ rows }) {
  const statusColor = {
    "Stock Out": "#dc2626",
    "Stock Low": "#f97316",
    "Within Limit": "#16a34a",
    "Excess Stock": "#eab308"
  };

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ background: "#f3f4f6" }}>
          <th style={th}>UC</th>
          <th style={th}>FC (With PO)</th>
          <th style={th}>FC (Without PO)</th>
          <th style={th}>Status</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.uc}>
            <td style={td}>{r.uc}</td>
            <td style={td}>{r.fc_with_po}</td>
            <td style={td}>{r.fc_without_po}</td>
            <td style={{ ...td, fontWeight: "bold", color: statusColor[r.status] }}>
              {r.status}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const th = {
  padding: "10px",
  borderBottom: "2px solid #e5e7eb",
  textAlign: "left"
};

const td = {
  padding: "10px",
  borderBottom: "1px solid #e5e7eb"
};
