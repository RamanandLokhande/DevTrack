import { useState } from "react";

import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  rectIntersection,
} from "@dnd-kit/core";

import {
  Plus,
  Search,
  RefreshCw,
  X,
} from "lucide-react";

import { useProjects } from "../hooks/useProjects";

import {
  useTasks,
  useUpdateTask,
  useDeleteTask,
} from "../hooks/useTasks";

import BoardColumn from "../components/board/BoardColumn";
import TaskForm from "../components/tasks/TaskForm";
import Modal from "../components/ui/Modal";
import ConfirmDialog from "../components/ui/ConfirmDialog";

const statuses = [
  "To Do",
  "In Progress",
  "Done",
];

const inputClass =
  "h-10 rounded-lg border border-border bg-surface px-3 text-sm text-foreground outline-none focus:border-primary";

export default function Board() {
  // API queries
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
  const [projectFilter, setProjectFilter] =
    useState("All");

  const [priority, setPriority] = useState("All");
  const [type, setType] = useState("All");

  // Modal states
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  const [defaultStatus, setDefaultStatus] =
    useState("To Do");

  // Drag-and-drop sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor)
  );

  const canCreate =
    !projectsLoading &&
    !projectsError &&
    projects.length > 0;

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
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

    const matchesProject =
      projectFilter === "All" ||
      taskProjectId === projectFilter;

    const matchesPriority =
      priority === "All" ||
      task.priority === priority;

    const matchesType =
      type === "All" ||
      task.type === type;

    return (
      matchesSearch &&
      matchesProject &&
      matchesPriority &&
      matchesType
    );
  });

  const hasFilters =
    search !== "" ||
    projectFilter !== "All" ||
    priority !== "All" ||
    type !== "All";

  function clearFilters() {
    setSearch("");
    setProjectFilter("All");
    setPriority("All");
    setType("All");
  }

  function openCreateForm(status = "To Do") {
    setEditingTask(null);
    setDefaultStatus(status);
    setFormOpen(true);
  }

  function openEditForm(task) {
    setEditingTask(task);
    setDefaultStatus(task.status);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingTask(null);
  }

  // Update task status
  function handleStatusChange(task, nextStatus) {
    if (
      !statuses.includes(nextStatus) ||
      task.status === nextStatus ||
      updateTask.isPending
    ) {
      return;
    }

    updateTask.mutate({
      id: task._id,
      data: {
        status: nextStatus,
      },
    });
  }

  // Handle task drop
  function handleDragEnd(event) {
    const { active, over } = event;

    if (!over) return;

    const task = active.data.current?.task;
    const nextStatus = over.id;

    if (!task) return;

    handleStatusChange(task, nextStatus);
  }

  // Delete task
  function handleDelete() {
    if (!deletingTask) return;

    deleteTask.mutate(deletingTask._id, {
      onSuccess: () => {
        setDeletingTask(null);
      },
    });
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Board
          </h1>

          <p className="mt-1 text-sm text-muted">
            Visualize and manage your project workflow.
          </p>
        </div>

        <button
          type="button"
          disabled={!canCreate}
          onClick={() => openCreateForm()}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
        >
          <Plus size={18} />
          New Task
        </button>
      </div>

      {/* Project errors */}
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
            Create a project before adding tasks.
          </div>
        )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-48 flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            aria-label="Search board tasks"
            placeholder="Search tasks..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            className={`${inputClass} w-full pl-10`}
          />
        </div>

        {/* Project filter */}
        <select
          aria-label="Filter board by project"
          value={projectFilter}
          onChange={(event) =>
            setProjectFilter(event.target.value)
          }
          className={inputClass}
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

        {/* Priority filter */}
        <select
          aria-label="Filter board by priority"
          value={priority}
          onChange={(event) =>
            setPriority(event.target.value)
          }
          className={inputClass}
        >
          <option value="All">All priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        {/* Type filter */}
        <select
          aria-label="Filter board by type"
          value={type}
          onChange={(event) =>
            setType(event.target.value)
          }
          className={inputClass}
        >
          <option value="All">All types</option>
          <option value="Task">Task</option>
          <option value="Bug">Bug</option>
          <option value="Feature">Feature</option>
        </select>

        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="flex items-center gap-1 text-sm text-muted hover:text-primary"
          >
            <X size={15} />
            Clear filters
          </button>
        )}
      </div>

      {/* Loading state */}
      {tasksLoading && (
        <div className="grid gap-4 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-96 animate-pulse rounded-xl border border-border bg-surface"
            />
          ))}
        </div>
      )}

      {/* Error state */}
      {tasksError && (
        <div className="rounded-xl border border-border bg-surface p-10 text-center">
          <h2 className="font-medium">
            Unable to load board
          </h2>

          <p className="mt-2 text-sm text-muted">
            Please check your connection.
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

      {/* Kanban board */}
      {!tasksLoading && !tasksError && (
        <>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted">
              Showing {filteredTasks.length} of{" "}
              {tasks.length} tasks
            </p>

            {updateTask.isPending && (
              <p className="text-xs text-primary">
                Updating task...
              </p>
            )}
          </div>

          <DndContext
            sensors={sensors}
            collisionDetection={rectIntersection}
            onDragEnd={handleDragEnd}
          >
            <div className="grid items-start gap-4 lg:grid-cols-3">
              {statuses.map((status) => (
                <BoardColumn
                  key={status}
                  status={status}
                  tasks={filteredTasks.filter(
                    (task) => task.status === status
                  )}
                  onAdd={openCreateForm}
                  onEdit={openEditForm}
                  onDelete={setDeletingTask}
                  onStatusChange={handleStatusChange}
                  disabled={updateTask.isPending}
                  canCreate={canCreate}
                />
              ))}
            </div>
          </DndContext>
        </>
      )}

      {/* Task form modal */}
      <Modal
        open={formOpen}
        onClose={closeForm}
        title={
          editingTask ? "Edit task" : "Create task"
        }
        description="Manage work items on your board."
      >
        <TaskForm
          key={editingTask?._id || "new"}
          task={editingTask}
          projects={projects}
          projectId={
            !editingTask && projectFilter !== "All"
              ? projectFilter
              : ""
          }
          defaultStatus={defaultStatus}
          onSuccess={closeForm}
          onCancel={closeForm}
        />
      </Modal>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleDelete}
        title="Delete task?"
        description={`Are you sure you want to delete "${deletingTask?.title || ""}"? This action cannot be undone.`}
        isLoading={deleteTask.isPending}
      />
    </div>
  );
}