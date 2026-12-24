import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "../api/dashboardApi";
import { useAuth } from "./useAuth";

export function useDashboard() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["dashboard", user?._id || user?.id],
    queryFn: dashboardApi.getOverview,
    enabled: Boolean(user),
    staleTime: 30000,
  });
}