import { LoaderCircle } from "lucide-react";

export default function PageLoader() {
  return (
    <div
      role="status"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-3"
    >
      <LoaderCircle
        size={32}
        className="animate-spin text-primary"
      />

      <p className="text-sm text-muted">
        Loading workspace...
      </p>
    </div>
  );
}