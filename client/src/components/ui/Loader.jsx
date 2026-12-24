import { LoaderCircle } from "lucide-react";

export default function Loader({
  message = "Loading workspace...",
}) {
  return (
    <div
      role="status"
      className="flex min-h-screen flex-col items-center justify-center gap-3"
    >
      <LoaderCircle
        size={28}
        className="animate-spin text-primary"
      />

      <p className="text-sm text-muted">
        {message}
      </p>
    </div>
  );
}