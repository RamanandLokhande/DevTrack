import {
  Circle,
  Clock3,
  CheckCircle2,
  Bug,
  Sparkles,
  ListTodo,
} from "lucide-react";

const statusConfig = {
  "To Do": {
    icon: Circle,
    className: "bg-zinc-500/10 text-muted",
  },

  "In Progress": {
    icon: Clock3,
    className: "bg-blue-500/10 text-blue-500",
  },

  Done: {
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-500",
  },
};

const priorityConfig = {
  Low: "bg-zinc-500/10 text-muted",
  Medium: "bg-amber-500/10 text-amber-500",
  High: "bg-orange-500/10 text-orange-500",
  Critical: "bg-red-500/10 text-red-500",
};

const typeConfig = {
  Task: {
    icon: ListTodo,
    className: "text-blue-500",
  },

  Bug: {
    icon: Bug,
    className: "text-red-500",
  },

  Feature: {
    icon: Sparkles,
    className: "text-violet-500",
  },
};

export function TaskStatus({ status }) {
  const config =
    statusConfig[status] || statusConfig["To Do"];

  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${config.className}`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

export function TaskPriority({ priority }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
        priorityConfig[priority] || "text-muted"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />

      {priority}
    </span>
  );
}

export function TaskType({ type }) {
  const config =
    typeConfig[type] || typeConfig.Task;

  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium ${config.className}`}
    >
      <Icon size={15} />
      {type}
    </span>
  );
}