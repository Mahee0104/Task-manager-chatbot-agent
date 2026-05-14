import { useEffect, useState } from "react";
import { getTasks } from "../../api/task.api";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  return (
    <div>
      <h3>Tasks</h3>

      {tasks.map((t, i) => (
        <div key={i}>
          {t.title} - {t.status}
        </div>
      ))}
    </div>
  );
}