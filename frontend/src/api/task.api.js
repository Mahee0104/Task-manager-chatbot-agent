import api from "./axios";

export const getTasks = async () => {
  const res = await api.get("/tasks/");
  return res.data;
};

export const addTask = async (title) => {
  const res = await api.post("/tasks/add", { title });
  return res.data;
};

export const completeTask = async (task_id) => {
  const res = await api.put(`/tasks/complete/${task_id}`);
  return res.data;
};