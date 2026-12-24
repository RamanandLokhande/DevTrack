import { Inbox } from "lucide-react";

export default function EmptyState({
  title = "Nothing here yet",
  description = "Your items will appear here.",
  icon: Icon = Inbox,
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
      <div className="mb-4 rounded-xl bg-surface-hover p-3 text-muted">
        <Icon size={24} />
      </div>

      <h3 className="font-medium">{title}</h3>

      <p className="mt-2 max-w-xs text-sm text-muted">
        {description}
      </p>

      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}