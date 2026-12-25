import { useDroppable } from "@dnd-kit/core";
import { Plus, Inbox } from "lucide-react";

import BoardCard from "./BoardCard";

const columnColors = {
  "To Do": "bg-zinc-400",
  "In Progress": "bg-blue-500",
  Done: "bg-emerald-500",
};

export default function BoardColumn({
  status,
  tasks = [],
  onAdd,
  onEdit,
  onDelete,
  onStatusChange,
  disabled = false,
  canCreate = true,
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
    disabled,
  });

  return (
    <section
      ref={setNodeRef}
      className={`min-h-[480px] min-w-0 rounded-xl border p-3 transition-colors ${
        isOver
          ? "border-primary bg-primary-soft"
          : "border-border bg-surface-hover"
      }`}
    >
      {/* Column header */}
      <div className="mb-4 flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              columnColors[status]
            }`}
          />

          <h2 className="text-sm font-semibold">
            {status}
          </h2>

          <span className="rounded-md bg-zinc-500/10 px-2 py-0.5 text-xs text-muted">
            {tasks.length}
          </span>
        </div>

        <button
          type="button"
          title={`Add task to ${status}`}
          aria-label={`Add task to ${status}`}
          disabled={!canCreate || disabled}
          onClick={() => onAdd(status)}
          className="rounded-lg p-1.5 text-muted hover:bg-primary-soft hover:text-primary disabled:opacity-50"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Tasks */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <BoardCard
            key={task._id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
            disabled={disabled}
          />
        ))}

        {/* Empty column */}
        {tasks.length === 0 && (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-border px-4 py-10 text-center">
            <Inbox
              size={26}
              className="text-muted"
            />

            <p className="mt-3 text-sm text-muted">
              No tasks
            </p>

            <p className="mt-1 text-xs text-muted">
              Drop a task here
            </p>
          </div>
        )}

        {/* Add task */}
        <button
          type="button"
          disabled={!canCreate || disabled}
          onClick={() => onAdd(status)}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border py-3 text-sm text-muted hover:border-primary hover:text-primary disabled:opacity-50"
        >
          <Plus size={16} />
          Add task
        </button>
      </div>
    </section>
  );
}