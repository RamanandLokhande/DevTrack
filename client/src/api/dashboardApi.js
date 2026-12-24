import api from "./axios";

export const dashboardApi = {
  getOverview: async () => {
    const response = await api.get("/dashboard");
    return response.data;
  },
};