import API from "./axios";

// Send message history to Gemini AI assistant
export const chatWithAI = (messages) => {
  return API.post("/ai/chat", { messages });
};

// Request automated AI complaint classification & triage
export const analyzeComplaintAI = (data) => {
  return API.post("/ai/analyze", data);
};

// Fetch dynamic AI insights for dashboard
export const getAIInsights = () => {
  return API.get("/ai/insights");
};

