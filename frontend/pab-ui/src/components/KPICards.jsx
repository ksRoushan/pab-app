export default function KPICard({ title, value, color }) {
  return (
    <div
      style={{
        padding: "16px",
        borderRadius: "8px",
        minWidth: "180px",
        backgroundColor: "#f9fafb",
        borderLeft: `6px solid ${color}`,
        boxShadow: "0 2px 4px rgba(0,0,0,0.08)"
      }}
    >
      <div style={{ fontSize: "13px", color: "#6b7280" }}>
        {title}
      </div>
      <div style={{ fontSize: "24px", fontWeight: "bold" }}>
        {value}
      </div>
    </div>
  );
}
