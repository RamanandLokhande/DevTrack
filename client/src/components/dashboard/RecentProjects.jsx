import { Folder } from "lucide-react";
import Badge from "../ui/Badge";
import EmptyState from "../ui/EmptyState";

export default function RecentProjects({ projects = [] }) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="border-b border-border px-5 py-4">
        <h2 className="font-semibold">Recent projects</h2>

        <p className="mt-1 text-xs text-muted">
          Recently updated projects
        </p>
      </div>

      {projects.length === 0 ? (
        <EmptyState
          icon={Folder}
          title="No projects yet"
          description="Your recently updated projects will appear here."
        />
      ) : (
        <div className="divide-y divide-border">
          {projects.map((project) => (
            <div
              key={project._id}
              className="flex items-center gap-3 px-5 py-4"
            >
              <div className="rounded-lg bg-surface-hover p-2.5 text-muted">
                <Folder size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {project.name}
                </p>

                <p className="mt-1 text-xs text-muted">
                  {project.priority} priority
                </p>
              </div>

              <Badge>{project.status}</Badge>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}