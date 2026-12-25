import { useState } from "react";

import {
  Plus,
  ListTodo,
  Circle,
  Clock3,
  CheckCircle2,
  Bug,
  RefreshCw,
} from "lucide-react";

import { useProjects } from "../../hooks/useProjects";

import {
  useTasks,
  useUpdateTask,
  useDeleteTask,
} from "../../hooks/useTasks";

import TaskForm from "./TaskForm";
import TaskFilters from "./TaskFilters";
import TaskTable from "./TaskTable";

import Modal from "../ui/Modal";
import ConfirmDialog from "../ui/ConfirmDialog";

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted">{label}</p>

        <div className={`rounded-lg p-2 ${color}`}>
          <Icon size={18} />
        </div>
      </div>

      <p className="mt-3 text-2xl font-semibold">
        {value}
      </p>
    </div>
  );
}

export default function TaskWorkspace({
  issuesOnly = false,
}) {
  const {
    data: tasks = [],
    isPending: tasksLoading,
    isError: tasksError,
    refetch: refetchTasks,
  } = useTasks();

  const {
    data: projects = [],
    isPending: projectsLoading,
    isError: projectsError,
    refetch: refetchProjects,
  } = useProjects();

  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  // Filters
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [type, setType] = useState("All");
  const [projectFilter, setProjectFilter] =
    useState("All");

  // Modal states
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  const itemName = issuesOnly ? "issue" : "task";

  // Issues page only displays bugs
  const workspaceTasks = issuesOnly
    ? tasks.filter((task) => task.type === "Bug")
    : tasks;

  // Statistics
  const totalTasks = workspaceTasks.length;

  const todoTasks = workspaceTasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const inProgressTasks = workspaceTasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = workspaceTasks.filter(
    (task) => task.status === "Done"
  ).length;

  // Filtering
  const filteredTasks = workspaceTasks.filter((task) => {
    const query = search.trim().toLowerCase();

    const taskProjectId =
      task.project?._id || task.project;

    const matchesSearch =
      task.title.toLowerCase().includes(query) ||
      (task.description || "")
        .toLowerCase()
        .includes(query) ||
      (task.project?.name || "")
        .toLowerCase()
        .includes(query);

    const matchesStatus =
      status === "All" || task.status === status;

    const matchesPriority =
      priority === "All" || task.priority === priority;

    const matchesType =
      issuesOnly ||
      type === "All" ||
      task.type === type;

    const matchesProject =
      projectFilter === "All" ||
      taskProjectId === projectFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      matchesType &&
      matchesProject
    );
  });

  function openCreateForm() {
    setEditingTask(null);
    setFormOpen(true);
  }

  function openEditForm(task) {
    setEditingTask(task);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingTask(null);
  }

  function handleStatusChange(task, nextStatus) {
    if (task.status === nextStatus) return;

    updateTask.mutate({
      id: task._id,
      data: {
        status: nextStatus,
      },
    });
  }

  function handleDelete() {
    if (!deletingTask) return;

    deleteTask.mutate(deletingTask._id, {
      onSuccess: () => setDeletingTask(null),
    });
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {issuesOnly ? "Issues" : "My Tasks"}
          </h1>

          <p className="mt-1 text-sm text-muted">
            {issuesOnly
              ? "Track and resolve bugs across your projects."
              : "Manage and track tasks across all your projects."}
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          disabled={
            projectsLoading ||
            projectsError ||
            projects.length === 0
          }
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
        >
          <Plus size={18} />

          {issuesOnly ? "New Issue" : "New Task"}
        </button>
      </div>

      {/* Project loading error */}
      {projectsError && (
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-sm text-red-500">
            Unable to load projects.
          </p>

          <button
            type="button"
            onClick={() => refetchProjects()}
            className="mt-2 text-sm text-primary"
          >
            Retry
          </button>
        </div>
      )}

      {/* No projects */}
      {!projectsLoading &&
        !projectsError &&
        projects.length === 0 && (
          <div className="rounded-xl border border-border bg-surface p-4 text-sm text-muted">
            Create a project before adding tasks or issues.
          </div>
        )}

      {/* Statistics */}
      {!tasksLoading && !tasksError && (
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <StatCard
            label={issuesOnly ? "Total issues" : "Total tasks"}
            value={totalTasks}
            icon={issuesOnly ? Bug : ListTodo}
            color="bg-primary-soft text-primary"
          />

          <StatCard
            label="To Do"
            value={todoTasks}
            icon={Circle}
            color="bg-zinc-500/10 text-muted"
          />

          <StatCard
            label="In Progress"
            value={inProgressTasks}
            icon={Clock3}
            color="bg-blue-500/10 text-blue-500"
          />

          <StatCard
            label={issuesOnly ? "Resolved" : "Completed"}
            value={completedTasks}
            icon={CheckCircle2}
            color="bg-emerald-500/10 text-emerald-500"
          />
        </div>
      )}

      {/* Filters */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter by project"
            value={projectFilter}
            onChange={(event) =>
              setProjectFilter(event.target.value)
            }
            className="h-10 rounded-lg border border-border bg-surface px-3 text-sm text-foreground outline-none focus:border-primary"
          >
            <option value="All">All projects</option>

            {projects.map((project) => (
              <option
                key={project._id}
                value={project._id}
              >
                {project.name}
              </option>
            ))}
          </select>

          {projectFilter !== "All" && (
            <button
              type="button"
              onClick={() => setProjectFilter("All")}
              className="text-sm text-muted hover:text-primary"
            >
              Clear project filter
            </button>
          )}
        </div>

        <TaskFilters
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
          priority={priority}
          setPriority={setPriority}
          type={type}
          setType={setType}
          showType={!issuesOnly}
        />

        {/* Loading state */}
        {tasksLoading && (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-16 animate-pulse rounded-xl border border-border bg-surface"
              />
            ))}
          </div>
        )}

        {/* Error state */}
        {tasksError && (
          <div className="rounded-xl border border-border bg-surface p-10 text-center">
            <h3 className="font-medium">
              Unable to load {itemName}s
            </h3>

            <p className="mt-2 text-sm text-muted">
              Please check your connection and try again.
            </p>

            <button
              type="button"
              onClick={() => refetchTasks()}
              className="mx-auto mt-4 flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm"
            >
              <RefreshCw size={16} />
              Try again
            </button>
          </div>
        )}

        {/* Task table */}
        {!tasksLoading && !tasksError && (
          <>
            <p className="text-sm text-muted">
              Showing {filteredTasks.length} of{" "}
              {totalTasks} {itemName}s
            </p>

            <TaskTable
              tasks={filteredTasks}
              showProject
              onEdit={openEditForm}
              onDelete={setDeletingTask}
              onStatusChange={handleStatusChange}
              updatingTaskId={
                updateTask.isPending
                  ? updateTask.variables?.id
                  : null
              }
            />
          </>
        )}
      </section>

      {/* Create and edit modal */}
      <Modal
        open={formOpen}
        onClose={closeForm}
        title={
          editingTask
            ? `Edit ${itemName}`
            : `Create ${itemName}`
        }
        description={
          issuesOnly
            ? "Manage bug reports and resolutions."
            : "Manage work items across your projects."
        }
      >
        <TaskForm
        key={editingTask?._id || "new"}
        projects={projects}
        task={editingTask}
        defaultType={issuesOnly ? "Bug" : "Task"}
        lockType={issuesOnly}
        onSuccess={closeForm}
        onCancel={closeForm}
     />
      </Modal>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleDelete}
        title={`Delete ${itemName}?`}
        description={`Are you sure you want to delete "${deletingTask?.title || ""}"? This action cannot be undone.`}
        isLoading={deleteTask.isPending}
      />
    </div>
  );
}