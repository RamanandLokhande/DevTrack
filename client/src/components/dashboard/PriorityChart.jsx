import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";

export default function PriorityChart({ priorities }) {
  const data = [
    {
      name: "Low",
      count: priorities.Low || 0,
      color: "#a1a1aa",
    },
    {
      name: "Medium",
      count: priorities.Medium || 0,
      color: "#818cf8",
    },
    {
      name: "High",
      count: priorities.High || 0,
      color: "#f59e0b",
    },
    {
      name: "Critical",
      count: priorities.Critical || 0,
      color: "#ef4444",
    },
  ];

  return (
    <section className="min-w-0 rounded-xl border border-border bg-surface p-5">
      <h2 className="font-semibold">
        Priority distribution
      </h2>

      <p className="mt-1 text-xs text-muted">
        Tasks grouped by importance
      </p>

      <div className="mt-5 h-44">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: "var(--muted)" }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              allowDecimals={false}
              width={30}
              tick={{ fontSize: 11, fill: "var(--muted)" }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              cursor={{ fill: "var(--surface-hover)" }}
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                color: "var(--foreground)",
              }}
            />

            <Bar
              dataKey="count"
              name="Tasks"
              radius={[5, 5, 0, 0]}
              maxBarSize={45}
              isAnimationActive={false}
            >
              {data.map((item) => (
                <Cell
                  key={item.name}
                  fill={item.color}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}