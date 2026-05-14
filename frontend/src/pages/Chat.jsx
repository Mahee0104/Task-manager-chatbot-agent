import { useEffect, useState } from "react";
import axios from "axios";

function Chat() {

  const [message, setMessage] = useState("");

  const [chats, setChats] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {

    fetchHistory();

  }, []);

  const fetchHistory = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/chat/history",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setChats(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const sendMessage = async () => {

    if (!message.trim()) return;

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/chat/send",
        {
          message
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const newChat = {
        user_message: message,
        bot_response: response.data.reply
      };

      setChats([...chats, newChat]);

      setMessage("");

    } catch (error) {

      console.log(error);

      alert("Chat failed");
    }
  };

  return (

    <div className="chat-container">

      <h2>Chatbot</h2>

      <div className="chat-box">

        {chats.map((chat, index) => (

          <div key={index}>

            <div className="user">
              <div className="message">
                {chat.user_message}
              </div>
            </div>

            <div className="bot">
              <div className="message">
                {chat.bot_response}
              </div>
            </div>

          </div>

        ))}

      </div>

      <input
        type="text"
        placeholder="Type message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>
        Send
      </button>

    </div>
  );
}

export default Chat;