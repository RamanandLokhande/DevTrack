import { LoaderCircle } from "lucide-react";

export default function Button({
  children,
  variant = "primary",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  ...props
}) {
  const variants = {
    primary:
      "bg-indigo-600 text-white hover:bg-indigo-700",

    secondary:
      "border border-border bg-surface text-foreground hover:bg-surface-hover",

    ghost:
      "text-muted hover:bg-surface-hover hover:text-foreground",

    danger:
      "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`
        inline-flex min-h-10 items-center justify-center
        gap-2 rounded-lg px-4 py-2 text-sm font-medium
        transition-colors disabled:opacity-50
        ${variants[variant]}
        ${className}
      `}
    >
      {loading && (
        <LoaderCircle
          size={16}
          className="animate-spin"
        />
      )}

      {children}
    </button>
  );
}