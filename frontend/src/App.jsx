import { useState } from "react";
import axios from "axios";

export default function App() {

  const [page, setPage] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState("");

  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const API = "http://127.0.0.1:8000";

  // ---------------- SIGNUP ----------------

  const signup = async () => {

    try {

      const res = await axios.post(
        `${API}/signup`,
        {
          name,
          email,
          password
        }
      );

      alert("Signup Successful");

      console.log(res.data);

      setPage("login");

    } catch (err) {

      console.log(err);

      alert("Signup Failed");
    }
  };

  // ---------------- LOGIN ----------------

  const login = async () => {

    try {

      const res = await axios.post(
        `${API}/login`,
        {
          email,
          password
        }
      );

      console.log(res.data);

      const accessToken = res.data.access_token;

      setToken(accessToken);

      localStorage.setItem(
        "token",
        accessToken
      );

      alert("Login Successful");

      setPage("chat");

    } catch (err) {

      console.log(err);

      alert("Login Failed");
    }
  };

  // ---------------- CHAT ----------------

  const sendMessage = async () => {

    try {

      const savedToken =
        localStorage.getItem("token");

      const res = await axios.post(
        `${API}/chat/send`,
        {
          message
        },
        {
          headers: {
            Authorization: `Bearer ${savedToken}`
          }
        }
      );

      console.log(res.data);

      setReply(res.data.reply);

    } catch (err) {

      console.log(err);

      alert("Chat Failed");
    }
  };

  // ---------------- UI ----------------

  return (

    <div className="container">

      <h1>Claim Processing Chatbot</h1>

      {
        page === "signup" && (

          <div className="card">

            <h2>Signup</h2>

            <input
              placeholder="Name"
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <input
              placeholder="Email"
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Password"
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <button onClick={signup}>
              Signup
            </button>

            <p
              onClick={() => setPage("login")}
              className="link"
            >
              Already have account? Login
            </p>

          </div>
        )
      }

      {
        page === "login" && (

          <div className="card">

            <h2>Login</h2>

            <input
              placeholder="Email"
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Password"
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <button onClick={login}>
              Login
            </button>

            <p
              onClick={() => setPage("signup")}
              className="link"
            >
              Create Account
            </p>

          </div>
        )
      }

      {
        page === "chat" && (

          <div className="card">

            <h2>Chatbot</h2>

            <input
              placeholder="Type message"
              onChange={(e) =>
                setMessage(e.target.value)
              }
            />

            <button onClick={sendMessage}>
              Send
            </button>

            <div className="chatbox">

              <p>
                <b>You:</b> {message}
              </p>

              <p>
                <b>Bot:</b> {reply}
              </p>

            </div>

          </div>
        )
      }

    </div>
  );
}