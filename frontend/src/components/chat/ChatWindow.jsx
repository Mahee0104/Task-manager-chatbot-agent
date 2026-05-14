import { useEffect, useState } from "react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import { sendMessage, getChatHistory } from "../../api/chat.api";

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);

  // LOAD HISTORY
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await getChatHistory();
        setMessages(data || []);
      } catch (err) {
        console.log(err);
      }
    };

    loadHistory();
  }, []);

  // SEND MESSAGE
  const handleSend = async (text) => {
    const userMsg = { role: "user", text };

    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await sendMessage(text);

      const botMsg = {
        role: "bot",
        text: res.reply,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, overflowY: "auto", padding: "10px" }}>
        {messages.map((m, i) => (
          <MessageBubble key={i} message={m} />
        ))}
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  );
}