import { AlertCircle, RefreshCw } from "lucide-react";
import Button from "./Button";

export default function ErrorState({
  message = "Unable to load data.",
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center rounded-xl border border-border bg-surface px-6 py-12 text-center"
    >
      <AlertCircle size={30} className="text-danger" />

      <h3 className="mt-4 font-medium">
        Something went wrong
      </h3>

      <p className="mt-2 text-sm text-muted">
        {message}
      </p>

      {onRetry && (
        <Button
          variant="secondary"
          onClick={onRetry}
          className="mt-5"
        >
          <RefreshCw size={16} />
          Try again
        </Button>
      )}
    </div>
  );
}