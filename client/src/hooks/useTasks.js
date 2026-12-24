import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";
import { taskApi } from "../api/taskApi";

export function useTasks(params = {}, enabled = true) {
  return useQuery({
    queryKey: ["tasks", params],

    queryFn: async () => {
      const response = await taskApi.getAll(params);
      return response.tasks;
    },

    enabled,
  });
}

export function useTask(id) {
  return useQuery({
    queryKey: ["task", id],

    queryFn: async () => {
      const response = await taskApi.getById(id);
      return response.task;
    },

    enabled: Boolean(id),
  });
}

async function refreshTaskData(queryClient) {
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: ["tasks"],
    }),

    queryClient.invalidateQueries({
      queryKey: ["task"],
    }),

    queryClient.invalidateQueries({
      queryKey: ["projects"],
    }),

    queryClient.invalidateQueries({
      queryKey: ["project"],
    }),

    queryClient.invalidateQueries({
      queryKey: ["dashboard"],
    }),
  ]);
}

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => taskApi.create(data),

    onSuccess: async () => {
      await refreshTaskData(queryClient);
      toast.success("Task created successfully");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to create task"
      );
    },
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) =>
      taskApi.update(id, data),

    onSuccess: async () => {
      await refreshTaskData(queryClient);
      toast.success("Task updated successfully");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to update task"
      );
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => taskApi.remove(id),

    onSuccess: async () => {
      await refreshTaskData(queryClient);
      toast.success("Task deleted successfully");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete task"
      );
    },
  });
}