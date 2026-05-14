import { useState } from "react";
import { sendMessage } from "../api/chat.api";

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const send = async (text) => {
    setLoading(true);

    // user message
    const userMsg = { role: "user", text };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await sendMessage(text);

      const botMsg = {
        role: "bot",
        text: res.reply,
        plan: res.plan,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Error connecting backend" },
      ]);
    }

    setLoading(false);
  };

  return { messages, send, loading };
};