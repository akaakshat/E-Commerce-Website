import { useState } from "react";
import axios from "axios";

export default function ChatBot() {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setChat([...chat, userMessage]);
    setInput("");

    try {
      const res = await axios.post("http://localhost:8000/chat", {
        message: input,
      });

      const botReply = { sender: "bot", text: res.data.reply };
      setChat(prev => [...prev, botReply]);
    } catch (err) {
      console.error(err);
      setChat(prev => [
        ...prev,
        { sender: "bot", text: "Something went wrong. Try again later." },
      ]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Ask Me Anything</h1>
      <div className="border p-3 h-96 overflow-y-auto rounded bg-white shadow">
        {chat.map((msg, i) => (
          <div
            key={i}
            className={`my-2 p-2 rounded ${
              msg.sender === "user" ? "bg-blue-100 text-right" : "bg-gray-100"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div className="flex mt-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          className="flex-1 p-2 border rounded-l"
          placeholder="Type your question..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 py-2 rounded-r"
        >
          Send
        </button>
      </div>
    </div>
  );
}