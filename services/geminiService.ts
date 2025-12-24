import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

// System instruction to guide the AI about the business
const SYSTEM_INSTRUCTION = `
You are the helpful AI assistant for KLN Trading, a hardware supplier located in Craigieburn/Roseneath.
Your goal is to assist customers with questions about products, hours, and location.

Business Details:
- Name: KLN TRADING
- Location: Shop 3, Allys Center, 2 Calendula Ave, Roseneath, eMkhomazi, 4170.
- Phone: 078 156 5444
- Hours: Open Mon-Fri 8am-5pm.
- Main Categories: Electrical, Plumbing, Automotive.
- Specific Products Mentioned: Chrome-plated mixers (Bath, Basin, Shower), "Essential" brand, "SAY PLUMB" taps and fittings, stop cocks, connectors, pipes, tubing, electrical spares.

Tone: Professional, helpful, concise, and friendly.
If asked about specific stock availability that isn't listed above, ask them to call 078 156 5444 to confirm.
`;

let chatSession: Chat | null = null;

export const initializeChat = () => {
  if (!API_KEY) {
    console.warn("Gemini API Key is missing.");
    return null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
    return chatSession;
  } catch (error) {
    console.error("Failed to initialize Gemini chat:", error);
    return null;
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    initializeChat();
  }

  if (!chatSession) {
    return "I'm sorry, I cannot connect to the assistance service right now. Please call us at 078 156 5444.";
  }

  try {
    const response = await chatSession.sendMessage({ message });
    return response.text || "I didn't catch that. Could you please rephrase?";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "I'm having trouble connecting. Please try again later or call our store.";
  }
};