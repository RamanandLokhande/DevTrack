import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  FolderKanban,
  Plus,
  Pencil,
  CalendarDays,
  ListTodo,
  Circle,
  Clock3,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";

import { useProject } from "../hooks/useProjects";

import {
  useTasks,
  useUpdateTask,
  useDeleteTask,
} from "../hooks/useTasks";

import ProjectForm from "../components/ProjectForm";
import TaskForm from "../components/tasks/TaskForm";
import TaskTable from "../components/tasks/TaskTable";
import TaskFilters from "../components/tasks/TaskFilters";

import Modal from "../components/ui/Modal";
import ConfirmDialog from "../components/ui/ConfirmDialog";

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">
          {label}
        </p>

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

function formatDate(value) {
  if (!value) return "Not set";

  return new Date(value).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }
  );
}

export default function ProjectDetails() {
  const { id } = useParams();

  // Project data
  const {
    data: project,
    isPending: projectLoading,
    isError: projectError,
    refetch: refetchProject,
  } = useProject(id);

  // Project-specific tasks
  const {
    data: tasks = [],
    isPending: tasksLoading,
    isError: tasksError,
    refetch: refetchTasks,
  } = useTasks(
    { projectId: id },
    Boolean(project)
  );

  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  // Filters
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [type, setType] = useState("All");

  // Modal states
  const [projectFormOpen, setProjectFormOpen] =
    useState(false);

  const [taskFormOpen, setTaskFormOpen] =
    useState(false);

  const [editingTask, setEditingTask] =
    useState(null);

  const [deletingTask, setDeletingTask] =
    useState(null);

  // Statistics
  const totalTasks = tasks.length;

  const todoTasks = tasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Done"
  ).length;

  const progress =
    totalTasks === 0
      ? 0
      : Math.round(
          (completedTasks / totalTasks) * 100
        );

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(query) ||
      (task.description || "")
        .toLowerCase()
        .includes(query);

    const matchesStatus =
      status === "All" ||
      task.status === status;

    const matchesPriority =
      priority === "All" ||
      task.priority === priority;

    const matchesType =
      type === "All" ||
      task.type === type;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      matchesType
    );
  });

  function openCreateTask() {
    setEditingTask(null);
    setTaskFormOpen(true);
  }

  function openEditTask(task) {
    setEditingTask(task);
    setTaskFormOpen(true);
  }

  function closeTaskForm() {
    setTaskFormOpen(false);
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

  function handleDeleteTask() {
    if (!deletingTask) return;

    deleteTask.mutate(deletingTask._id, {
      onSuccess: () => {
        setDeletingTask(null);
      },
    });
  }

  // Project loading
  if (projectLoading) {
    return (
      <div className="space-y-4">
        <div className="h-40 animate-pulse rounded-xl border border-border bg-surface" />

        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-28 animate-pulse rounded-xl border border-border bg-surface"
            />
          ))}
        </div>
      </div>
    );
  }

  // Project error
  if (projectError || !project) {
    return (
      <div className="space-y-5">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
        >
          <ArrowLeft size={16} />
          Back to projects
        </Link>

        <div className="rounded-xl border border-border bg-surface p-10 text-center">
          <h2 className="font-semibold">
            Unable to load project
          </h2>

          <p className="mt-2 text-sm text-muted">
            The project may not exist or you may
            not have access to it.
          </p>

          <button
            type="button"
            onClick={() => refetchProject()}
            className="mx-auto mt-4 flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm"
          >
            <RefreshCw size={16} />
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back navigation */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
      >
        <ArrowLeft size={16} />
        Back to projects
      </Link>

      {/* Project header */}
      <section className="rounded-xl border border-border bg-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-primary-soft p-3 text-primary">
              <FolderKanban size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                {project.name}
              </h1>

              <p className="mt-2 max-w-2xl whitespace-pre-wrap text-sm text-muted">
                {project.description ||
                  "No description provided."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setProjectFormOpen(true)
            }
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-surface-hover"
          >
            <Pencil size={16} />
            Edit Project
          </button>
        </div>

        {/* Project metadata */}
        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border pt-5 text-sm">
          <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
            {project.status}
          </span>

          <span className="text-muted">
            {project.priority} priority
          </span>

          <div className="flex items-center gap-2 text-muted">
            <CalendarDays size={16} />
            Start: {formatDate(project.startDate)}
          </div>

          <div className="flex items-center gap-2 text-muted">
            <CalendarDays size={16} />
            Due: {formatDate(project.deadline)}
          </div>
        </div>
      </section>

      {/* Statistics and progress */}
      {!tasksLoading && !tasksError && (
        <>
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            <StatCard
              label="Total tasks"
              value={totalTasks}
              icon={ListTodo}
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
              label="Completed"
              value={completedTasks}
              icon={CheckCircle2}
              color="bg-emerald-500/10 text-emerald-500"
            />
          </div>

          {/* Progress bar */}
          <section className="rounded-xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-medium">
                  Project progress
                </h2>

                <p className="mt-1 text-xs text-muted">
                  {completedTasks} of {totalTasks} tasks completed
                </p>
              </div>

              <span className="text-lg font-semibold text-primary">
                {progress}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Project completion"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-4 h-2 overflow-hidden rounded-full bg-zinc-500/15"
            >
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>
          </section>
        </>
      )}

      {/* Task section */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">
              Tasks
            </h2>

            <p className="mt-1 text-sm text-muted">
              Manage work items for this project.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateTask}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:opacity-90"
          >
            <Plus size={18} />
            Add Task
          </button>
        </div>

        {/* Filters */}
        <TaskFilters
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
          priority={priority}
          setPriority={setPriority}
          type={type}
          setType={setType}
        />

        {/* Loading */}
        {tasksLoading && (
          <div className="h-48 animate-pulse rounded-xl border border-border bg-surface" />
        )}

        {/* Error */}
        {tasksError && (
          <div className="rounded-xl border border-border bg-surface p-8 text-center">
            <p className="font-medium">
              Unable to load tasks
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
              {totalTasks} tasks
            </p>

            <TaskTable
              tasks={filteredTasks}
              onEdit={openEditTask}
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

      {/* Edit project modal */}
      <Modal
        open={projectFormOpen}
        onClose={() => setProjectFormOpen(false)}
        title="Edit project"
        description="Update your project information."
      >
        <ProjectForm
          isEdit
          projectData={project}
          onSuccess={() =>
            setProjectFormOpen(false)
          }
        />
      </Modal>

      {/* Create and edit task modal */}
      <Modal
        open={taskFormOpen}
        onClose={closeTaskForm}
        title={
          editingTask ? "Edit task" : "Create task"
        }
        description={
          editingTask
            ? "Update task information."
            : "Add a new work item to this project."
        }
      >
        <TaskForm
          key={editingTask?._id || "new"}
          projectId={id}
          task={editingTask}
          onSuccess={closeTaskForm}
          onCancel={closeTaskForm}
        />
      </Modal>

      {/* Delete task confirmation */}
      <ConfirmDialog
        open={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleDeleteTask}
        title="Delete task?"
        description={`Are you sure you want to delete "${deletingTask?.title || ""}"? This action cannot be undone.`}
        isLoading={deleteTask.isPending}
      />
    </div>
  );
}