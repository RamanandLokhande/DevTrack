import { useState } from "react";
import { Plus, FolderKanban, RefreshCw } from "lucide-react";

import {
  useProjects,
  useDeleteProject,
} from "../hooks/useProjects";

import ProjectCard from "../components/projects/ProjectCard";
import ProjectFilters from "../components/projects/ProjectFilters";
import ProjectForm from "../components/ProjectForm";
import Modal from "../components/ui/Modal";
import ConfirmDialog from "../components/ui/ConfirmDialog";

export default function Projects() {
  const {
    data: projects = [],
    isPending,
    isError,
    refetch,
  } = useProjects();

  const deleteProject = useDeleteProject();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");

  const [formOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(null);

  const filteredProjects = projects.filter((project) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      project.name.toLowerCase().includes(query) ||
      (project.description || "").toLowerCase().includes(query);

    const matchesStatus =
      status === "All" || project.status === status;

    const matchesPriority =
      priority === "All" || project.priority === priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  function openCreateModal() {
    setEditingProject(null);
    setFormOpen(true);
  }

  function openEditModal(project) {
    setEditingProject(project);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingProject(null);
  }

  function handleDelete() {
    if (!deletingProject) return;

    deleteProject.mutate(deletingProject._id, {
      onSuccess: () => {
        setDeletingProject(null);
      },
    });
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Projects
          </h1>

          <p className="mt-1 text-sm text-muted">
            Create, organize and manage your projects.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          <Plus size={18} />
          New Project
        </button>
      </div>

      {/* Search and filters */}
      <ProjectFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        priority={priority}
        setPriority={setPriority}
      />

      {/* Loading state */}
      {isPending && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-56 animate-pulse rounded-xl border border-border bg-surface"
            />
          ))}
        </div>
      )}

      {/* Error state */}
      {isError && (
        <div className="rounded-xl border border-border bg-surface p-10 text-center">
          <h3 className="font-medium">
            Unable to load projects
          </h3>

          <p className="mt-2 text-sm text-muted">
            Something went wrong. Please try again.
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="mx-auto mt-4 flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm"
          >
            <RefreshCw size={16} />
            Try again
          </button>
        </div>
      )}

      {/* Empty state */}
      {!isPending &&
        !isError &&
        filteredProjects.length === 0 && (
          <div className="flex flex-col items-center rounded-xl border border-border bg-surface px-6 py-16 text-center">
            <div className="rounded-xl bg-primary-soft p-4 text-primary">
              <FolderKanban size={28} />
            </div>

            <h3 className="mt-4 font-semibold">
              {projects.length === 0
                ? "No projects yet"
                : "No matching projects"}
            </h3>

            <p className="mt-2 text-sm text-muted">
              {projects.length === 0
                ? "Create your first project to get started."
                : "Try changing your search or filters."}
            </p>

            {projects.length === 0 && (
              <button
                type="button"
                onClick={openCreateModal}
                className="mt-5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white"
              >
                Create Project
              </button>
            )}
          </div>
        )}

      {/* Projects grid */}
      {!isPending &&
        !isError &&
        filteredProjects.length > 0 && (
          <>
            <p className="text-sm text-muted">
              Showing {filteredProjects.length} of{" "}
              {projects.length} projects
            </p>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  onEdit={openEditModal}
                  onDelete={setDeletingProject}
                />
              ))}
            </div>
          </>
        )}

      {/* Create and edit modal */}
      <Modal
        open={formOpen}
        onClose={closeForm}
        title={
          editingProject ? "Edit project" : "Create project"
        }
        description={
          editingProject
            ? "Update your project information."
            : "Organize your work in a new project."
        }
      >
        <ProjectForm
          isEdit={Boolean(editingProject)}
          projectData={editingProject}
          onSuccess={closeForm}
        />
      </Modal>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={Boolean(deletingProject)}
        onClose={() => setDeletingProject(null)}
        onConfirm={handleDelete}
        title="Delete project?"
        description={`Are you sure you want to delete "${deletingProject?.name || ""}"? This action cannot be undone.`}
        isLoading={deleteProject.isPending}
      />
    </div>
  );
}