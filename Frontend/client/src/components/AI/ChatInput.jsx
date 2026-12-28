import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

const ChatInput = ({ onSend, disabled = false }) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (disabled || message.trim() === "") return;
    onSend(message);
    setMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex gap-3 mt-4">
      <input
        type="text"
        disabled={disabled}
        placeholder={disabled ? "Waiting for response..." : "Ask something about complaints, departments, SLAs..."}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyPress}
        className="flex-1 border border-slate-200 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-50 disabled:text-slate-400"
      />

      <button
        onClick={handleSend}
        disabled={disabled || message.trim() === ""}
        className="bg-blue-600 text-white px-6 rounded-xl hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center gap-2 font-medium transition cursor-pointer shadow-sm"
      >
        <FaPaperPlane />
        Send
      </button>
    </div>
  );
};

export default ChatInput;