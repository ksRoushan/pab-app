import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function PABChart({ months, pab }) {
  const data = months.map((m, i) => ({
    month: m,
    pab: pab[i]
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <LineChart data={data}>
        <XAxis
          dataKey="month"
          angle={-45}
          textAnchor="end"
          height={70}
          interval={2}
        />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="pab"
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
