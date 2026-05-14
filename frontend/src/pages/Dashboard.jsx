import ChatWindow from "../components/chat/ChatWindow";
import TaskList from "../components/tasks/TaskList";

export default function Dashboard() {
  return (
    <div style={{ display: "flex" }}>
      <div style={{ flex: 2 }}>
        <ChatWindow />
      </div>

      <div style={{ flex: 1 }}>
        <TaskList />
      </div>
    </div>
  );
}