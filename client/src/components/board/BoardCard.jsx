import { useDraggable } from "@dnd-kit/core";

import {
  GripVertical,
  Pencil,
  Trash2,
  CalendarDays,
  FolderKanban,
} from "lucide-react";

import {
  TaskType,
  TaskPriority,
} from "../tasks/TaskStatus";

export default function BoardCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
  disabled = false,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: task._id,
    data: {
      task,
    },
    disabled,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 50,
      }
    : undefined;

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`relative rounded-xl border border-border bg-surface p-4 transition-colors ${
        isDragging
          ? "border-primary opacity-80 shadow-xl"
          : "hover:border-primary/40"
      }`}
    >
      {/* Card header */}
      <div className="flex items-center justify-between gap-2">
        <TaskType type={task.type} />

        <button
          type="button"
          disabled={disabled}
          {...attributes}
          {...listeners}
          aria-label={`Drag ${task.title}`}
          className="touch-none cursor-grab rounded-md p-1 text-muted hover:text-primary active:cursor-grabbing disabled:opacity-50"
        >
          <GripVertical size={18} />
        </button>
      </div>

      {/* Task information */}
      <h3 className="mt-3 break-words text-sm font-semibold leading-relaxed">
        {task.title}
      </h3>

      {task.description && (
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
          {task.description}
        </p>
      )}

      {/* Priority */}
      <div className="mt-3">
        <TaskPriority priority={task.priority} />
      </div>

      {/* Project and date */}
      <div className="mt-4 space-y-2 border-t border-border pt-3">
        <div className="flex items-center gap-2 text-xs text-muted">
          <FolderKanban size={14} />

          <span className="truncate">
            {task.project?.name || "Unknown project"}
          </span>
        </div>

        {task.dueDate && (
          <div className="flex items-center gap-2 text-xs text-muted">
            <CalendarDays size={14} />

            {new Date(task.dueDate).toLocaleDateString(
              "en-IN",
              {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "UTC",
              }
            )}
          </div>
        )}
      </div>

      {/* Accessible status control */}
      <select
        aria-label={`Change status of ${task.title}`}
        value={task.status}
        disabled={disabled}
        onChange={(event) =>
          onStatusChange(task, event.target.value)
        }
        className="mt-3 w-full rounded-lg border border-border bg-surface px-2 py-2 text-xs text-foreground outline-none focus:border-primary disabled:opacity-50"
      >
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      {/* Card actions */}
      <div className="mt-3 flex justify-end gap-1">
        <button
          type="button"
          title="Edit task"
          aria-label={`Edit ${task.title}`}
          disabled={disabled}
          onClick={() => onEdit(task)}
          className="rounded-lg p-2 text-muted hover:bg-primary-soft hover:text-primary disabled:opacity-50"
        >
          <Pencil size={15} />
        </button>

        <button
          type="button"
          title="Delete task"
          aria-label={`Delete ${task.title}`}
          disabled={disabled}
          onClick={() => onDelete(task)}
          className="rounded-lg p-2 text-muted hover:bg-red-500/10 hover:text-red-500 disabled:opacity-50"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </article>
  );
}