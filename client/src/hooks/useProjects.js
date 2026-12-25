import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { projectApi } from "../api/projectApi";
import toast from "react-hot-toast";

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await projectApi.getAll();
      return response.projects;
    },
  });
}

export function useProject(id) {
  return useQuery({
    queryKey: ["project", id],
    queryFn: async () => {
      const response = await projectApi.getById(id);
      return response.project;
    },
    enabled: Boolean(id),
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => projectApi.remove(id),

   onSuccess: async () => {
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: ["projects"],
    }),

    queryClient.invalidateQueries({
      queryKey: ["project"],
    }),

    queryClient.invalidateQueries({
      queryKey: ["tasks"],
    }),

    queryClient.invalidateQueries({
      queryKey: ["task"],
    }),

    queryClient.invalidateQueries({
      queryKey: ["dashboard"],
    }),
  ]);

  toast.success(
    "Project and associated tasks deleted successfully"
  );
},

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete project"
      );
    },
  });
}