import api from "./axios";

export const taskApi = {
  getAll: async (params = {}) => {
    const response = await api.get("/tasks", { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/tasks", data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/tasks/${id}`, data);
    return response.data;
  },

  remove: async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },
};