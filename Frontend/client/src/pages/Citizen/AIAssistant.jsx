import { useState, useRef, useEffect } from "react";
import ChatMessage from "../../components/AI/ChatMessage";
import ChatInput from "../../components/AI/ChatInput";
import QuickQuestions from "../../components/AI/QuickQuestions";
import { chatWithAI } from "../../api/aiApi";
import { FaRobot, FaCircleNotch } from "react-icons/fa";

const AIAssistant = () => {
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  })();

  const userName = user?.fullName?.split(" ")[0] || "Citizen";

  const [messages, setMessages] = useState([
    {
      message: `Hello ${userName} 👋 I am your Gemini-powered AI Grievance Assistant. How can I help you report an issue or navigate municipal services today?`,
      sender: "ai",
    },
  ]);

  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const sendMessage = async (text) => {
    if (!text || text.trim() === "" || loading) return;

    const userMessage = {
      message: text.trim(),
      sender: "user",
    };

    const newHistory = [...messages, userMessage];
    setMessages(newHistory);
    setLoading(true);

    try {
      const res = await chatWithAI(newHistory);
      const aiReply =
        res.data?.reply ||
        "I have received your inquiry. Please ensure you provide all relevant details when submitting your complaint.";

      setMessages((prev) => [
        ...prev,
        {
          message: aiReply,
          sender: "ai",
        },
      ]);
    } catch (error) {
      console.error("AI Assistant Error:", error);
      const errorMsg =
        error.response?.data?.message ||
        "I encountered a temporary connection issue. If you haven't added your GEMINI_API_KEY in Backend/.env, please make sure it is configured.";

      setMessages((prev) => [
        ...prev,
        {
          message: errorMsg,
          sender: "ai",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 text-white p-4 rounded-2xl shadow-md">
          <FaRobot className="text-3xl" />
        </div>

        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            AI Grievance Assistant
          </h1>
          <p className="text-gray-500 text-sm md:text-base mt-1">
            Powered by Google Gemini • Redressal Guidance, Jurisdiction & Department Routing
          </p>
        </div>
      </div>

      {/* Quick Questions */}
      <div className="mb-6">
        <QuickQuestions onSelect={sendMessage} />
      </div>

      {/* Chat Area */}
      <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6 md:p-8">
        <div className="flex justify-between items-center pb-4 border-b mb-6">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
            <span className="font-semibold text-slate-700">Gemini Redressal Bot</span>
          </div>
          <span className="text-xs text-slate-400">Real-time civic guidance</span>
        </div>

        {/* Message Container */}
        <div className="h-[460px] overflow-y-auto pr-2 space-y-2">
          {messages.map((msg, index) => (
            <ChatMessage
              key={index}
              message={msg.message}
              sender={msg.sender}
            />
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-slate-500 text-sm py-2">
              <FaCircleNotch className="animate-spin text-blue-600" />
              <span>Gemini AI is thinking...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <ChatInput onSend={sendMessage} disabled={loading} />
      </div>
    </div>
  );
};

export default AIAssistant;