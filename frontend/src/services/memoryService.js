import api from "../api/axios";

export const getMemories = async () => {
  const response = await api.get("/memory/");
  return response.data;
};

export const addMemory = async (memory) => {
  const response = await api.post("/memory/", memory);
  return response.data;
};

export const updateMemory = async (id, memory) => {
  const response = await api.put(`/memory/${id}`, memory);
  return response.data;
};

export const deleteMemory = async (id) => {
  const response = await api.delete(`/memory/${id}`);
  return response.data;
};