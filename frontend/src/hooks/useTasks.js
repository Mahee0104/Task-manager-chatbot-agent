import { useEffect, useState } from "react";
import {
  getTasks,
  addTask,
  completeTask,
} from "../api/task.api";

export default function useTasks() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const createTask = async (title) => {
    await addTask(title);
    loadTasks();
  };

  const markDone = async (id) => {
    await completeTask(id);
    loadTasks();
  };

  return { tasks, createTask, markDone };
}