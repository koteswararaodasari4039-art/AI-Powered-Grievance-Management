import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Helper to get GoogleGenAI instance safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === "" || apiKey === "your_key_here") {
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

// Configurable model name prioritizing user request
const getModelName = () => {
  return process.env.GEMINI_MODEL || "gemini-2.5-flash";
};

/**
 * Interactive Civic Grievance AI Assistant
 */
export const chatWithAssistant = async (messages, userContext = {}) => {
  const client = getGeminiClient();

  const systemInstruction = `You are the official AI Grievance Assistant for the Public Grievance Redressal Portal.
Your purpose:
1. Help citizens report civic issues (such as road damage, water leakage, garbage disposal, broken streetlights, public health hazards, drainage overflow).
2. Guide citizens on which department handles their problem (e.g., Municipal Corporation, Public Works Department / PWD, Water Supply & Sewerage Board, Electricity Board, Health & Sanitation).
3. Explain SLA (Service Level Agreement) timelines (High priority: 24-48 hours; Medium priority: 3-5 days; Low priority: 7-10 days).
4. Advise on providing good evidence: clear photos, landmark location, precise description.
5. Answer questions politely, empathetically, and constructively.
${userContext.name ? `The citizen's name is ${userContext.name}.` : ""}
Keep answers concise, clear, helpful, and formatted nicely with bullet points where appropriate.`;

  if (!client) {
    // Graceful fallback when API key is pending
    const latestUserMsg = messages[messages.length - 1]?.message || "";
    const lower = latestUserMsg.toLowerCase();

    if (lower.includes("road") || lower.includes("pothole")) {
      return "For potholes and damaged roads, your complaint will be routed to the **Public Works Department (PWD)** or **Municipal Roads Division**. Please submit a complaint with clear photos and the nearest landmark. Typical resolution SLA is 48-72 hours.";
    }
    if (lower.includes("water") || lower.includes("drain") || lower.includes("sewage")) {
      return "For water supply disruptions or sewage/drainage overflow, complaints are assigned to the **Water Supply and Sewerage Board**. Please mention the specific street address and duration of the problem.";
    }
    if (lower.includes("garbage") || lower.includes("waste") || lower.includes("trash")) {
      return "For uncollected garbage or illegal dumping, complaints are handled by the **Sanitation and Waste Management Department**. These are generally addressed within 24 hours.";
    }
    if (lower.includes("light") || lower.includes("electric") || lower.includes("power")) {
      return "For street light repairs or electrical hazards, complaints are dispatched to the **Electricity Board / Municipal Electrical Department**. High-risk dangling wires are treated with High Priority.";
    }

    return "Hello! I am your AI Grievance Assistant. I can help you identify the right municipal department, draft effective complaints, or track existing issues. How can I assist you with your civic issue today?\n\n*(Note: Add your GEMINI_API_KEY to Backend/.env to enable live deep-reasoning AI responses).*";
  }

  try {
    // Format conversation history for Gemini
    const contents = messages.map((m) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.message }],
    }));

    const model = getModelName();
    let response;
    try {
      response = await client.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });
    } catch (modelErr) {
      console.warn(`Model ${model} failed, falling back to gemini-2.5-flash:`, modelErr.message);
      response = await client.models.generateContent({
        model: "gemini-2.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });
    }

    return response.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error.message);
    return `I apologize, but I encountered an issue processing your request: ${error.message}. Please verify your GEMINI_API_KEY in the Backend .env file.`;
  }
};

/**
/**
 * Deterministic Heuristic Emergency Hazard Detector (ML Fallback & Verification)
 */
export const detectEmergencyHeuristic = ({ title = "", description = "", category = "" }) => {
  const text = `${title} ${description} ${category}`.toLowerCase();

  const electricalHazards = [
    "wire breakdown", "broken wire", "hanging wire", "snapped wire", "electric wire",
    "live wire", "open wire", "loose wire", "wire fallen", "fallen wire", "electric spark",
    "sparking", "sparks", "transformer burst", "transformer blast", "transformer fire",
    "short circuit", "pole fell", "electric pole fell", "current leaking", "electrocution",
    "high voltage", "wire cut", "dangling wire"
  ];

  const civilHazards = [
    "open manhole", "uncovered manhole", "manhole open", "sewer open", "sinkhole",
    "road collapse", "road caved", "bridge collapsed", "bridge crack", "landslide",
    "wall collapse", "building crack", "trench open"
  ];

  const chemicalGasHazards = [
    "gas leak", "gas leakage", "pipeline burst", "gas pipe", "cylinder burst",
    "cylinder leak", "chemical leak", "toxic fume", "chlorine leak"
  ];

  const waterHazards = [
    "water main burst", "pipeline burst", "severe flooding", "water contamination"
  ];

  for (const phrase of electricalHazards) {
    if (text.includes(phrase)) {
      return {
        isEmergency: true,
        priority: "High",
        category: "Electricity",
        department: "Electricity Board",
        urgencyReason: `Critical electrical hazard detected: "${phrase}". High risk of electrocution, fire, or power grid failure. Immediate response required.`,
        confidence: 99,
      };
    }
  }

  for (const phrase of civilHazards) {
    if (text.includes(phrase)) {
      return {
        isEmergency: true,
        priority: "High",
        category: "Road & Transport",
        department: "Public Works Department (PWD)",
        urgencyReason: `Severe civil danger detected: "${phrase}". High risk of fatal vehicular or pedestrian accidents.`,
        confidence: 96,
      };
    }
  }

  for (const phrase of chemicalGasHazards) {
    if (text.includes(phrase)) {
      return {
        isEmergency: true,
        priority: "High",
        category: "Public Safety",
        department: "Disaster Management & Fire Services",
        urgencyReason: `Hazardous gas or toxic substance leak detected: "${phrase}". Immediate explosion and health risk.`,
        confidence: 98,
      };
    }
  }

  for (const phrase of waterHazards) {
    if (text.includes(phrase)) {
      return {
        isEmergency: true,
        priority: "High",
        category: "Water Supply",
        department: "Water Supply & Sewerage Board",
        urgencyReason: `Major water infrastructure disruption detected: "${phrase}". Risk of structural erosion or flooding.`,
        confidence: 95,
      };
    }
  }

  return { isEmergency: false };
};

/**
 * Automated Complaint Classification & Triage
 */
export const analyzeComplaintAI = async ({ title, description, category, address }) => {
  const heuristicEmergency = detectEmergencyHeuristic({ title, description, category });
  const client = getGeminiClient();

  const prompt = `You are an AI Civic Redressal & Emergency Hazard Triage engine.
Analyze this citizen complaint for a municipal public grievance redressal portal:
Title: "${title || "Not specified"}"
Description: "${description || "Not specified"}"
User-selected Category: "${category || "Uncategorized"}"
Location: "${address || "Not specified"}"

Evaluate if this issue is an EMERGENCY HAZARD (e.g., wire breakdown, live electric wire hanging/fallen, sparking transformer, gas leakage, open manhole on active street, sinkhole, structural collapse).
Any direct threat to human life or public safety MUST be flagged as an emergency with "High" priority.

Return ONLY a valid JSON object matching this schema:
{
  "category": "string (e.g., Road & Transport, Water Supply, Sanitation, Electricity, Public Health, Drainage, Public Safety, Other)",
  "priority": "High" | "Medium" | "Low",
  "isEmergency": boolean (true if urgent life-safety or public hazard such as wire breakdown, false otherwise),
  "urgencyReason": "string (clear reason if emergency or explanation of priority level)",
  "department": "string (e.g., Public Works Department (PWD), Municipal Corporation, Water Supply & Sewerage Board, Electricity Board, Health & Sanitation, Disaster Management)",
  "confidence": number (integer between 75 and 99),
  "duplicateRisk": "Low" | "Medium" | "High",
  "summary": "string (2-3 sentence executive assessment)",
  "recommendedAction": "string (actionable immediate next step for authorities)"
}`;

  if (!client) {
    // Fallback heuristic classification
    const text = `${title} ${description}`.toLowerCase();
    let detectedCategory = category || "Civic Infrastructure";
    let department = "Municipal Corporation";
    let priority = "Medium";
    let confidence = 85;

    if (heuristicEmergency.isEmergency) {
      return {
        category: heuristicEmergency.category,
        priority: "High",
        isEmergency: true,
        urgencyReason: heuristicEmergency.urgencyReason,
        department: heuristicEmergency.department,
        confidence: heuristicEmergency.confidence,
        duplicateRisk: "Low",
        summary: `EMERGENCY ALERT: Automated triage classified this as a critical hazard (${heuristicEmergency.urgencyReason}). Routed with top priority.`,
        recommendedAction: `Immediately dispatch rapid response unit from ${heuristicEmergency.department} to ${address || "the reported location"}.`,
      };
    }

    if (text.includes("pothole") || text.includes("road") || text.includes("bridge") || text.includes("traffic")) {
      detectedCategory = "Road & Transport";
      department = "Public Works Department (PWD)";
      priority = text.includes("accident") || text.includes("danger") || text.includes("deep") ? "High" : "Medium";
      confidence = 92;
    } else if (text.includes("water") || text.includes("pipe") || text.includes("leak") || text.includes("flood")) {
      detectedCategory = "Water Supply";
      department = "Water Supply & Sewerage Board";
      priority = text.includes("contamination") || text.includes("burst") ? "High" : "Medium";
      confidence = 90;
    } else if (text.includes("garbage") || text.includes("waste") || text.includes("smell") || text.includes("trash")) {
      detectedCategory = "Sanitation";
      department = "Health & Sanitation Department";
      priority = "Medium";
      confidence = 88;
    } else if (text.includes("electric") || text.includes("light") || text.includes("wire") || text.includes("spark")) {
      detectedCategory = "Electricity";
      department = "Electricity Board";
      priority = "High";
      confidence = 93;
    }

    return {
      category: detectedCategory,
      priority,
      isEmergency: false,
      urgencyReason: priority === "High" ? "High safety or disruption risk identified." : "Standard resolution procedure.",
      department,
      confidence,
      duplicateRisk: "Low",
      summary: `Automated assessment indicates an issue concerning ${detectedCategory}. Priority is designated as ${priority}.`,
      recommendedAction: `Inspect the site at ${address || "the reported location"} and verify the reported condition.`,
    };
  }

  try {
    const model = getModelName();
    let response;
    try {
      response = await client.models.generateContent({
        model,
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      });
    } catch (modelErr) {
      console.warn(`Model ${model} failed, falling back to gemini-2.5-flash:`, modelErr.message);
      response = await client.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      });
    }

    const parsed = JSON.parse(response.text);

    // If heuristic or Gemini detected emergency, enforce emergency & High priority
    const isEmergency = Boolean(heuristicEmergency.isEmergency || parsed.isEmergency);
    const finalPriority = isEmergency ? "High" : (parsed.priority || "Medium");
    const urgencyReason = heuristicEmergency.urgencyReason || parsed.urgencyReason || (isEmergency ? "Critical hazard requires immediate emergency action." : "Standard queue priority.");
    const department = (isEmergency && heuristicEmergency.department) ? heuristicEmergency.department : (parsed.department || "Municipal Corporation");

    return {
      category: parsed.category || heuristicEmergency.category || category || "Civic Issue",
      priority: finalPriority,
      isEmergency,
      urgencyReason,
      department,
      confidence: Math.max(parsed.confidence || 85, heuristicEmergency.confidence || 85),
      duplicateRisk: parsed.duplicateRisk || "Low",
      summary: parsed.summary || (isEmergency ? `EMERGENCY: Urgent attention required. ${urgencyReason}` : "Standard complaint processed."),
      recommendedAction: parsed.recommendedAction || `Inspect location at ${address || "reported coordinates"}.`,
    };
  } catch (error) {
    console.error("Gemini Analysis Error:", error.message);
    const isEmergency = Boolean(heuristicEmergency.isEmergency);
    return {
      category: heuristicEmergency.category || category || "Civic Issue",
      priority: isEmergency ? "High" : "Medium",
      isEmergency,
      urgencyReason: heuristicEmergency.urgencyReason || (isEmergency ? "Identified hazard requires priority intervention." : "Standard review."),
      department: heuristicEmergency.department || "Municipal Corporation",
      confidence: heuristicEmergency.confidence || 80,
      duplicateRisk: "Low",
      summary: isEmergency ? `EMERGENCY ALERT: ${heuristicEmergency.urgencyReason}` : "AI analysis defaulted due to service response. Standard inspection recommended.",
      recommendedAction: `Inspect site at ${address || "the reported location"}.`,
    };
  }
};

