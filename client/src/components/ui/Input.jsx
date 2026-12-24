import { useId } from "react";

export default function Input({
  label,
  error,
  className = "",
  id,
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium"
        >
          {label}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${inputId}-error` : undefined
        }
        className={`
          h-11 w-full rounded-lg border bg-surface
          px-3 text-sm text-foreground
          outline-none transition-colors
          placeholder:text-muted
          focus:border-primary
          focus:ring-2 focus:ring-primary/10
          ${error ? "border-danger" : "border-border"}
          ${className}
        `}
      />

      {error && (
        <p
          id={`${inputId}-error`}
          className="text-xs text-danger"
        >
          {error}
        </p>
      )}
    </div>
  );
}