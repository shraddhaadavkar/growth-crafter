import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000/api";

const ChatPage = () => {
  const { token } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const ADMIN_ID = "admin";

  const api = axios.create({
    baseURL: API_URL,
    headers: { Authorization: `Bearer ${token}` },
  });

  useEffect(() => {
    if (!token) return;

    const fetchMessages = async () => {
      try {
        const res = await api.get(`/chat/${ADMIN_ID}`);
        setMessages(res.data);
      } catch (err) {
        console.error("Load chat error:", err.response?.data || err.message);
      }
    };

    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [token]);

  const sendMessage = async () => {
    if (!text.trim()) return;
    try {
      await api.post("/chat/send", { to: ADMIN_ID, text });
      setText("");
    } catch (err) {
      console.error("Send error:", err.response?.data || err.message);
    }
  };

  return (
    <div style={{ minHeight: "70vh", padding: "40px", color: "white" }}>
      <h2>Chat with Admin</h2>

      <div
        style={{
          marginTop: "16px",
          marginBottom: "16px",
          height: "300px",
          overflowY: "auto",
          border: "1px solid #374151",
          padding: "8px",
        }}
      >
        {messages.length === 0 && <p>No messages yet.</p>}
        {messages.map((m) => (
          <div key={m._id} style={{ marginBottom: "8px" }}>
            <strong>{m.from === ADMIN_ID ? "Admin" : "You"}:</strong> {m.text}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <input
          style={{ flex: 1, padding: "8px" }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default ChatPage;
