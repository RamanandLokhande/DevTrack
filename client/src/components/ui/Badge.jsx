const styles = {
  Planned: "bg-zinc-500/10 text-muted",
  "To Do": "bg-zinc-500/10 text-muted",
  "In Progress": "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  Completed: "bg-emerald-500/10 text-success",
  Done: "bg-emerald-500/10 text-success",
  Low: "bg-zinc-500/10 text-muted",
  Medium: "bg-amber-500/10 text-warning",
  High: "bg-orange-500/10 text-orange-600",
  Critical: "bg-red-500/10 text-danger",
  Bug: "bg-red-500/10 text-danger",
  Feature: "bg-primary-soft text-primary",
};

export default function Badge({ children }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium ${
        styles[children] || "bg-surface-hover text-muted"
      }`}
    >
      {children}
    </span>
  );
}