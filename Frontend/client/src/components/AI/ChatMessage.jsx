import { FaRobot, FaUser } from "react-icons/fa";

const ChatMessage = ({ message, sender }) => {
  const isUser = sender === "user";

  return (
    <div
      className={`flex items-start gap-3 mb-4 ${
        isUser ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-sm ${
          isUser
            ? "bg-blue-600 text-white shadow-sm"
            : "bg-indigo-600 text-white shadow-sm"
        }`}
      >
        {isUser ? <FaUser /> : <FaRobot />}
      </div>

      <div
        className={`max-w-2xl px-5 py-3 rounded-2xl whitespace-pre-wrap text-sm leading-relaxed shadow-sm ${
          isUser
            ? "bg-blue-600 text-white rounded-tr-none"
            : "bg-slate-100 text-slate-800 border border-slate-200 rounded-tl-none"
        }`}
      >
        {message}
      </div>
    </div>
  );
};

export default ChatMessage;