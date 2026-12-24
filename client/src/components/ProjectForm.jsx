import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { projectApi } from "../api/projectApi";

const emptyFormData = {
  name: "",
  description: "",
  status: "Planned",
  priority: "Medium",
  startDate: "",
  deadline: "",
};

const toDateInput = (value) => {
  if (!value) return "";

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toISOString().split("T")[0];
};

const createInitialFormData = (isEdit, projectData) => {
  if (!isEdit || !projectData) return { ...emptyFormData };

  return {
    name: projectData.name || "",
    description: projectData.description || "",
    status: projectData.status || "Planned",
    priority: projectData.priority || "Medium",
    startDate: toDateInput(projectData.startDate),
    deadline: toDateInput(projectData.deadline),
  };
};

const getFormErrors = (formData) => {
  const newErrors = {};

  if (!formData.name.trim()) {
    newErrors.name = "Project name is required";
  } else if (formData.name.trim().length > 100) {
    newErrors.name = "Project name cannot exceed 100 characters";
  }

  if (
    formData.status &&
    !["Planned", "In Progress", "Completed"].includes(formData.status)
  ) {
    newErrors.status = "Invalid status";
  }

  if (
    formData.priority &&
    !["Low", "Medium", "High"].includes(formData.priority)
  ) {
    newErrors.priority = "Invalid priority";
  }

  if (formData.startDate && Number.isNaN(Date.parse(formData.startDate))) {
    newErrors.startDate = "Invalid date format";
  }

  if (formData.deadline && Number.isNaN(Date.parse(formData.deadline))) {
    newErrors.deadline = "Invalid date format";
  }

  if (formData.startDate && formData.deadline) {
    const startDate = new Date(formData.startDate);
    const deadlineDate = new Date(formData.deadline);
    if (startDate > deadlineDate) {
      newErrors.deadline = "Deadline cannot be before start date";
    }
  }

  return newErrors;
};

const ProjectFormFields = ({
  isEdit,
  projectData,
  onSuccess,
}) => {
  const [formData, setFormData] = useState(() =>
    createInitialFormData(isEdit, projectData)
  );
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = getFormErrors(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    if (isEdit && !projectData?._id) return;

    setIsLoading(true);
    try {
      if (isEdit) {
        await projectApi.update(projectData._id, formData);
      } else {
        await projectApi.create(formData);
      }

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["projects"] }),
        isEdit
          ? queryClient.invalidateQueries({
              queryKey: ["project", projectData._id],
            })
          : Promise.resolve(),
      ]);

      toast.success(isEdit ? "Project updated" : "Project created");
      if (onSuccess) {
        onSuccess();
      } else {
        navigate(-1);
      }
    } catch (error) {
      setErrors((previous) => ({
        ...previous,
        message:
          error.response?.data?.message ||
          "An error occurred",
      }));
      toast.error(error.response?.data?.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      status: event.target.value,
    }));
  };

  const handlePriorityChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      priority: event.target.value,
    }));
  };

  const handleDateChange = (event, field) => {
    setFormData((previous) => ({
      ...previous,
      [field]: event.target.value,
    }));
  };

  const hasErrors = Object.keys(getFormErrors(formData)).length > 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700" htmlFor="name">
          Project Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          disabled={isLoading}
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700" htmlFor="status">
          Status
        </label>
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleStatusChange}
          className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          disabled={isLoading}
        >
          <option value="Planned">Planned</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        {errors.status && (
          <p className="mt-1 text-sm text-red-600">{errors.status}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700" htmlFor="priority">
          Priority
        </label>
        <select
          id="priority"
          name="priority"
          value={formData.priority}
          onChange={handlePriorityChange}
          className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          disabled={isLoading}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        {errors.priority && (
          <p className="mt-1 text-sm text-red-600">{errors.priority}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700" htmlFor="startDate">
          Start Date
        </label>
        <input
          type="date"
          id="startDate"
          name="startDate"
          value={formData.startDate}
          onChange={(event) => handleDateChange(event, "startDate")}
          className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          disabled={isLoading}
        />
        {errors.startDate && (
          <p className="mt-1 text-sm text-red-600">{errors.startDate}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700" htmlFor="deadline">
          Deadline
        </label>
        <input
          type="date"
          id="deadline"
          name="deadline"
          value={formData.deadline}
          onChange={(event) => handleDateChange(event, "deadline")}
          className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          disabled={isLoading}
        />
        {errors.deadline && (
          <p className="mt-1 text-sm text-red-600">{errors.deadline}</p>
        )}
        {errors.message && (
          <p className="mt-1 text-sm text-red-600">{errors.message}</p>
        )}
      </div>

      <div className="flex justify-between items-center">
        <button
          type="submit"
          className={`px-6 py-2 rounded-md font-medium transition-colors ${
            isLoading || hasErrors
              ? "bg-gray-300 text-gray-700 cursor-not-allowed"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
          }`}
          disabled={isLoading || hasErrors}
        >
          {isLoading ? "Saving..." : "Save Project"}
        </button>
      </div>
    </form>
  );
};

const ProjectForm = ({ isEdit = false, projectData = null, onSuccess }) => {
  const projectKey = isEdit
    ? [
        projectData?._id || "loading",
        projectData?.name || "",
        projectData?.description || "",
        projectData?.status || "",
        projectData?.priority || "",
        projectData?.startDate || "",
        projectData?.deadline || "",
      ].join(":")
    : "new";

  return (
    <ProjectFormFields
      key={projectKey}
      isEdit={isEdit}
      projectData={projectData}
      onSuccess={onSuccess}
    />
  );
};

export default ProjectForm;
