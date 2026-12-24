import { Layers3 } from "lucide-react";

export default function Brand() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
        <Layers3 size={21} />
      </div>

      <span className="text-lg font-semibold tracking-tight">
        DevTrack
      </span>
    </div>
  );
}