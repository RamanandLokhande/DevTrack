import {
  FolderKanban,
  Pencil,
  Trash2,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";
import { Link } from "react-router-dom";

const statusStyles = {
  Planned: "bg-zinc-500/10 text-muted",
  "In Progress": "bg-blue-500/10 text-blue-500",
  Completed: "bg-emerald-500/10 text-emerald-500",
};

const priorityStyles = {
  Low: "text-muted",
  Medium: "text-amber-500",
  High: "text-red-500",
};

export default function ProjectCard({
  project,
  onEdit,
  onDelete,
}) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/40">
      <div className="flex items-center justify-between">
        <div className="rounded-lg bg-primary-soft p-2.5 text-primary">
          <FolderKanban size={21} />
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            title="Edit project"
            aria-label={`Edit ${project.name}`}
            onClick={() => onEdit(project)}
            className="rounded-md p-2 text-muted hover:bg-surface-hover hover:text-primary"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            title="Delete project"
            aria-label={`Delete ${project.name}`}
            onClick={() => onDelete(project)}
            className="rounded-md p-2 text-muted hover:bg-red-500/10 hover:text-red-500"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <Link
        to={`/projects/${project._id}`}
        className="mt-4 flex items-center justify-between gap-2 hover:text-primary"
      >
        <h2 className="truncate text-base font-semibold">
          {project.name}
        </h2>

        <ArrowUpRight size={16} className="shrink-0 text-muted" />
      </Link>

      <p className="mt-2 line-clamp-2 min-h-10 text-sm text-muted">
        {project.description || "No description provided."}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
            statusStyles[project.status] || "text-muted"
          }`}
        >
          {project.status}
        </span>

        <span
          className={`text-xs font-medium ${
            priorityStyles[project.priority] || "text-muted"
          }`}
        >
          {project.priority} priority
        </span>
      </div>

      <div className="mt-auto pt-5">
        <div className="flex items-center gap-2 border-t border-border pt-4 text-xs text-muted">
          <CalendarDays size={14} />

          {project.deadline
            ? `Due ${new Date(project.deadline).toLocaleDateString()}`
            : "No deadline"}
        </div>
      </div>
    </article>
  );
}