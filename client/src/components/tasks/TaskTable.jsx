import {
  Pencil,
  Trash2,
  ListTodo,
} from "lucide-react";

import {
  TaskStatus,
  TaskPriority,
  TaskType,
} from "./TaskStatus";

const statuses = [
  "To Do",
  "In Progress",
  "Done",
];

export default function TaskTable({
  tasks = [],
  onEdit,
  onDelete,
  onStatusChange,
  showProject = false,
  updatingTaskId = null,
}) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-border bg-surface px-6 py-14 text-center">
        <div className="rounded-xl bg-primary-soft p-4 text-primary">
          <ListTodo size={28} />
        </div>

        <h3 className="mt-4 font-semibold">
          No tasks found
        </h3>

        <p className="mt-2 text-sm text-muted">
          Add a new task or change your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-surface">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="border-b border-border bg-surface-hover">
          <tr className="text-xs font-medium text-muted">
            <th className="px-5 py-4">Task</th>

            {showProject && (
              <th className="px-5 py-4">Project</th>
            )}

            <th className="px-5 py-4">Type</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Priority</th>
            <th className="px-5 py-4">Due date</th>
            <th className="px-5 py-4 text-right">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-border">
          {tasks.map((task) => {
            const isUpdating =
              updatingTaskId === task._id;

            const isOverdue =
              task.dueDate &&
              task.status !== "Done" &&
              new Date(task.dueDate)
                .toISOString()
                .slice(0, 10) <
                new Date().toLocaleDateString("en-CA");

            return (
              <tr
                key={task._id}
                className="transition-colors hover:bg-surface-hover"
              >
                {/* Title */}
                <td className="px-5 py-4">
                  <div className="max-w-64">
                    <p className="font-medium text-foreground">
                      {task.title}
                    </p>

                    {task.description && (
                      <p className="mt-1 truncate text-xs text-muted">
                        {task.description}
                      </p>
                    )}
                  </div>
                </td>

                {/* Project */}
                {showProject && (
                  <td className="px-5 py-4 text-muted">
                    {task.project?.name ||
                      "Unknown project"}
                  </td>
                )}

                {/* Type */}
                <td className="px-5 py-4">
                  <TaskType type={task.type} />
                </td>

                {/* Status */}
                <td className="px-5 py-4">
                  {onStatusChange ? (
                    <select
                      aria-label={`Change status of ${task.title}`}
                      value={task.status}
                      disabled={isUpdating}
                      onChange={(event) =>
                        onStatusChange(
                          task,
                          event.target.value
                        )
                      }
                      className="rounded-lg border border-border bg-surface px-2 py-1.5 text-xs text-foreground outline-none focus:border-primary disabled:opacity-50"
                    >
                      {statuses.map((status) => (
                        <option
                          key={status}
                          value={status}
                        >
                          {status}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <TaskStatus status={task.status} />
                  )}
                </td>

                {/* Priority */}
                <td className="px-5 py-4">
                  <TaskPriority
                    priority={task.priority}
                  />
                </td>

                {/* Due date */}
                <td
                  className={`whitespace-nowrap px-5 py-4 text-xs ${
                    isOverdue
                      ? "text-red-500"
                      : "text-muted"
                  }`}
                >
                  {task.dueDate
                    ? new Date(
                        task.dueDate
                      ).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        timeZone: "UTC",
                      })
                    : "—"}
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      title="Edit task"
                      aria-label={`Edit ${task.title}`}
                      disabled={isUpdating}
                      onClick={() => onEdit(task)}
                      className="rounded-lg p-2 text-muted hover:bg-primary-soft hover:text-primary disabled:opacity-50"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      title="Delete task"
                      aria-label={`Delete ${task.title}`}
                      disabled={isUpdating}
                      onClick={() => onDelete(task)}
                      className="rounded-lg p-2 text-muted hover:bg-red-500/10 hover:text-red-500 disabled:opacity-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}