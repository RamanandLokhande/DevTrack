import { Circle, CheckCircle2, Clock } from "lucide-react";

import Badge from "../ui/Badge";
import EmptyState from "../ui/EmptyState";

export default function RecentTasks({ tasks = [] }) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="border-b border-border px-5 py-4">
        <h2 className="font-semibold">Recent tasks</h2>

        <p className="mt-1 text-xs text-muted">
          Recently updated work
        </p>
      </div>

      {tasks.length === 0 ? (
        <EmptyState
          title="No tasks yet"
          description="Your recently updated tasks will appear here."
        />
      ) : (
        <div className="divide-y divide-border">
          {tasks.map((task) => {
            const Icon =
              task.status === "Done"
                ? CheckCircle2
                : task.status === "In Progress"
                  ? Clock
                  : Circle;

            return (
              <div
                key={task._id}
                className="flex items-center gap-3 px-5 py-4"
              >
                <Icon
                  size={19}
                  className={
                    task.status === "Done"
                      ? "shrink-0 text-success"
                      : "shrink-0 text-muted"
                  }
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {task.title}
                  </p>

                  <p className="mt-1 truncate text-xs text-muted">
                    {task.project?.name || "Project unavailable"}
                  </p>
                </div>

                <Badge>{task.priority}</Badge>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}