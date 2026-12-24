export default function StatCard({
  title,
  value,
  icon: Icon,
  description,
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/30">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted">
          {title}
        </p>

        <Icon size={19} className="text-muted" />
      </div>

      <p className="mt-4 text-3xl font-semibold tracking-tight tabular-nums">
        {value ?? 0}
      </p>

      {description && (
        <p className="mt-2 text-xs text-muted">
          {description}
        </p>
      )}
    </div>
  );
}