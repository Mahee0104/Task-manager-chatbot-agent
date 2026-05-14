import { useEffect, useState } from "react";
import { getChatHistory } from "../../api/chat.api";

export default function ChatHistory({ onSelect }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await getChatHistory();
    setHistory(data);
  };

  return (
    <div className="p-3 border-r h-full overflow-y-auto">

      <h3 className="font-bold mb-3">Chat History</h3>

      {history.map((h, i) => (
        <div
          key={i}
          className="p-2 mb-2 bg-gray-100 rounded cursor-pointer"
          onClick={() => onSelect(h)}
        >
          {h.user_message?.slice(0, 30)}
        </div>
      ))}
    </div>
  );
}