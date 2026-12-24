import { Search, X } from "lucide-react";

const inputClass =
  "h-10 rounded-lg border border-border bg-surface px-3 text-sm outline-none focus:border-primary";

export default function ProjectFilters({
  search,
  setSearch,
  status,
  setStatus,
  priority,
  setPriority,
}) {
  const hasFilters =
    search !== "" || status !== "All" || priority !== "All";

  function clearFilters() {
    setSearch("");
    setStatus("All");
    setPriority("All");
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative min-w-48 flex-1">
        <Search
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type="search"
          aria-label="Search projects"
          placeholder="Search projects..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className={`${inputClass} w-full pl-10`}
        />
      </div>

      <select
        aria-label="Filter by status"
        value={status}
        onChange={(event) => setStatus(event.target.value)}
        className={inputClass}
      >
        <option value="All">All statuses</option>
        <option value="Planned">Planned</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        aria-label="Filter by priority"
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
        className={inputClass}
      >
        <option value="All">All priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      {hasFilters && (
        <button
          type="button"
          onClick={clearFilters}
          className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-muted hover:text-primary"
        >
          <X size={15} />
          Clear filters
        </button>
      )}
    </div>
  );
}