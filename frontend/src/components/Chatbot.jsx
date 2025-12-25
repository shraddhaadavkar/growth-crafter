import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const faqs = [
  { q: "services", a: "We offer SEO, social media marketing, email marketing and performance ads." },
  { q: "contact",  a: "You can contact us from the Contact page or by filling the inquiry form." },
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false); // start closed
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi, I am GrowthBot. How can I help you?" },
  ]);
  const [input, setInput] = useState("");

  const { user, token } = useAuth();

  const handleSend = () => {
    if (!input.trim()) return;

    if (!user || !token) {
      alert("Please login to chat with GrowthBot.");
      return;
    }

    const userMsg = { from: "user", text: input };
    const match = faqs.find((f) =>
      input.toLowerCase().includes(f.q.toLowerCase())
    );

    const botMsg = {
      from: "bot",
      text: match
        ? match.a
        : "Thanks for your question. Our team will get back to you soon.",
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  if (!isOpen) {
    return (
      <button className="chat-toggle-btn" onClick={() => setIsOpen(true)}>
        Chat
      </button>
    );
  }

  return (
    <div className="chatbot">
      <div className="chat-header">
        <span>GrowthBot</span>
        <button onClick={() => setIsOpen(false)}>✕</button>
      </div>

      <div className="chat-window">
        {messages.map((m, idx) => (
          <div key={idx} className={`msg ${m.from}`}>
            {m.text}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about services or contact..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default Chatbot;
