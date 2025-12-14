export default function StatusBadge({ status }) {
  const colors = {
    "Stock Out": "red",
    "Stock Low": "orange",
    "Within Limit": "green",
    "Excess Stock": "gold"
  };

  return (
    <span style={{ color: colors[status], fontWeight: "bold" }}>
      {status}
    </span>
  );
}
