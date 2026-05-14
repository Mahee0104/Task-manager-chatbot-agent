import api from "./axios";

export const getReminders = async () => {
  const res = await api.get("/reminders");
  return res.data;
};