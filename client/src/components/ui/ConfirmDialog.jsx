import { AlertTriangle } from "lucide-react";
import Modal from "./Modal";

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "Confirm deletion",
  description = "This action cannot be undone.",
  confirmText = "Delete",
  isLoading = false,
}) {
  return (
    <Modal
      open={open}
      onClose={() => {
        if (!isLoading) onClose();
      }}
      title={title}
    >
      <div className="space-y-5">
        <div className="flex items-start gap-4">
          <div className="shrink-0 rounded-xl bg-red-500/10 p-3 text-red-500">
            <AlertTriangle size={24} />
          </div>

          <p className="pt-1 text-sm leading-relaxed text-muted">
            {description}
          </p>
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            disabled={isLoading}
            onClick={onClose}
            className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-surface-hover disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isLoading}
            onClick={onConfirm}
            className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-50"
          >
            {isLoading ? "Deleting..." : confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
}