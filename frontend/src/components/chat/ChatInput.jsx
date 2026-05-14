import { useState } from "react";
import ChatInput from "./ChatInput";
import MessageBubble from "./MessageBubble";

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);

  const handleNewMessage = (data) => {
    setMessages((prev) => [
      ...prev,
      { role: "user", text: data.message },
      { role: "bot", text: data.reply },
    ]);
  };

  return (
    <div>
      <div>
        {messages.map((msg, i) => (
          <MessageBubble key={i} msg={msg} />
        ))}
      </div>

      <ChatInput onNewMessage={handleNewMessage} />
    </div>
  );
}