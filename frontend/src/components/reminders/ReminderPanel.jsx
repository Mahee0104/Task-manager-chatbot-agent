import { useEffect, useState } from "react";
import { getReminders } from "../../api/reminder.api";

export default function ReminderPanel() {
  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    load();
    const interval = setInterval(load, 5000); // 🔥 auto refresh

    return () => clearInterval(interval);
  }, []);

  const load = async () => {
    const data = await getReminders();
    setReminders(data);
  };

  return (
    <div className="p-3 border-l">
      <h3 className="font-bold">Reminders</h3>

      {reminders.map((r, i) => (
        <div key={i} className="p-2 bg-yellow-100 my-2 rounded">
          {r.title}
        </div>
      ))}
    </div>
  );
}