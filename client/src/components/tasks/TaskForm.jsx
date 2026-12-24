import { useState } from "react";

import {
  useCreateTask,
  useUpdateTask,
} from "../../hooks/useTasks";

const inputClass =
  "w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary disabled:opacity-50";

const labelClass =
  "mb-1.5 block text-sm font-medium text-foreground";

function formatDateInput(value) {
  if (!value) return "";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? ""
    : date.toISOString().split("T")[0];
}

export default function TaskForm({
  projectId = "",
  projects = [],
  task = null,
  defaultType = "Task",
  defaultStatus = "To Do",
  onSuccess,
  onCancel,
}) {
  const isEdit = Boolean(task?._id);

  const createTask = useCreateTask();
  const updateTask = useUpdateTask();

  const isLoading =
    createTask.isPending || updateTask.isPending;

  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",

    projectId:
      task?.project?._id ||
      task?.project ||
      projectId ||
      "",

    type: task?.type || defaultType,
    status: task?.status || defaultStatus,
    priority: task?.priority || "Medium",
    dueDate: formatDateInput(task?.dueDate),
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  }

  function validate() {
    const nextErrors = {};

    if (!formData.title.trim()) {
      nextErrors.title = "Task title is required";
    } else if (formData.title.trim().length > 150) {
      nextErrors.title =
        "Title cannot exceed 150 characters";
    }

    if (formData.description.length > 2000) {
      nextErrors.description =
        "Description cannot exceed 2000 characters";
    }

    if (!isEdit && !formData.projectId) {
      nextErrors.projectId = "Please select a project";
    }

    if (
      formData.dueDate &&
      Number.isNaN(Date.parse(formData.dueDate))
    ) {
      nextErrors.dueDate = "Invalid due date";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isLoading || !validate()) return;

    const payload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      type: formData.type,
      status: formData.status,
      priority: formData.priority,
      dueDate: formData.dueDate || null,
    };

    try {
      if (isEdit) {
        await updateTask.mutateAsync({
          id: task._id,
          data: payload,
        });
      } else {
        await createTask.mutateAsync({
          ...payload,
          projectId: formData.projectId,
        });
      }

      onSuccess?.();
    } catch (error) {
      setErrors((previous) => ({
        ...previous,
        message:
          error.response?.data?.message ||
          "Unable to save task. Please try again.",
      }));
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      {/* Task title */}
      <div>
        <label htmlFor="task-title" className={labelClass}>
          Task title *
        </label>

        <input
          id="task-title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter task title"
          maxLength={150}
          disabled={isLoading}
          className={inputClass}
        />

        {errors.title && (
          <p className="mt-1 text-xs text-red-500">
            {errors.title}
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <label
          htmlFor="task-description"
          className={labelClass}
        >
          Description
        </label>

        <textarea
          id="task-description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe what needs to be done..."
          rows={4}
          maxLength={2000}
          disabled={isLoading}
          className={`${inputClass} resize-y`}
        />

        <div className="mt-1 flex justify-between">
          <p className="text-xs text-red-500">
            {errors.description}
          </p>

          <span className="text-xs text-muted">
            {formData.description.length}/2000
          </span>
        </div>
      </div>

      {/* Project selection */}
      {!projectId && !isEdit && (
        <div>
          <label
            htmlFor="task-project"
            className={labelClass}
          >
            Project *
          </label>

          <select
            id="task-project"
            name="projectId"
            value={formData.projectId}
            onChange={handleChange}
            disabled={isLoading}
            className={inputClass}
          >
            <option value="">Select a project</option>

            {projects.map((project) => (
              <option
                key={project._id}
                value={project._id}
              >
                {project.name}
              </option>
            ))}
          </select>

          {errors.projectId && (
            <p className="mt-1 text-xs text-red-500">
              {errors.projectId}
            </p>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Type */}
        <div>
          <label
            htmlFor="task-type"
            className={labelClass}
          >
            Type
          </label>

          <select
            id="task-type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            disabled={isLoading}
            className={inputClass}
          >
            <option value="Task">Task</option>
            <option value="Bug">Bug</option>
            <option value="Feature">Feature</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label
            htmlFor="task-status"
            className={labelClass}
          >
            Status
          </label>

          <select
            id="task-status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            disabled={isLoading}
            className={inputClass}
          >
            <option value="To Do">To Do</option>
            <option value="In Progress">
              In Progress
            </option>
            <option value="Done">Done</option>
          </select>
        </div>

        {/* Priority */}
        <div>
          <label
            htmlFor="task-priority"
            className={labelClass}
          >
            Priority
          </label>

          <select
            id="task-priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            disabled={isLoading}
            className={inputClass}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </div>

        {/* Due date */}
        <div>
          <label
            htmlFor="task-due-date"
            className={labelClass}
          >
            Due date
          </label>

          <input
            id="task-due-date"
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            disabled={isLoading}
            className={inputClass}
          />

          {errors.dueDate && (
            <p className="mt-1 text-xs text-red-500">
              {errors.dueDate}
            </p>
          )}
        </div>
      </div>

      {/* API error */}
      {errors.message && (
        <div
          role="alert"
          className="rounded-lg bg-red-500/10 p-3 text-sm text-red-500"
        >
          {errors.message}
        </div>
      )}

      {/* Form actions */}
      <div className="flex justify-end gap-3 border-t border-border pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-surface-hover disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
        >
          {isLoading
            ? "Saving..."
            : isEdit
              ? "Save Changes"
              : "Create Task"}
        </button>
      </div>
    </form>
  );
}