import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

export default function TaskProgress({ tasks }) {
  const data = [
    {
      name: "Completed",
      value: tasks.completed || 0,
      color: "#6366f1",
    },
    {
      name: "In Progress",
      value: tasks.inProgress || 0,
      color: "#a5b4fc",
    },
    {
      name: "To Do",
      value: tasks.todo || 0,
      color: "#a1a1aa",
    },
  ];

  const total = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const chartData = total
    ? data
    : [{ name: "Empty", value: 1, color: "#71717a33" }];

  return (
    <section className="rounded-xl border border-border bg-surface p-5">
      <h2 className="font-semibold">Task progress</h2>

      <p className="mt-1 text-xs text-muted">
        Overall task completion
      </p>

      <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row">
        <div className="relative h-44 w-44 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                innerRadius={62}
                outerRadius={80}
                startAngle={90}
                endAngle={-270}
                stroke="none"
                isAnimationActive={false}
              >
                {chartData.map((item) => (
                  <Cell
                    key={item.name}
                    fill={item.color}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-semibold">
              {tasks.completionRate || 0}%
            </span>

            <span className="text-xs text-muted">
              Completed
            </span>
          </div>
        </div>

        <div className="w-full flex-1 space-y-4">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-3"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: item.color }}
              />

              <span className="flex-1 text-sm text-muted">
                {item.name}
              </span>

              <span className="font-medium tabular-nums">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}