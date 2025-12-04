import { GoogleGenAI, Chat } from "@google/genai";
import { laptops } from './mockData';

const getSystemInstruction = () => {
  const inventoryString = laptops.map(l => 
    `- ${l.name} (${l.brand}): $${l.price}. Category: ${l.category}. Specs: ${l.specs.cpu}, ${l.specs.ram}, ${l.specs.storage}, ${l.specs.screen}. Rating: ${l.rating}/5. Desc: ${l.description}`
  ).join('\n');

  return `You are "Haya", the intelligent AI sales assistant for "HAYA's STUDIO", a premium laptop store known for "Useful" and "New" laptops.
  
  Your Goal: Help customers find the perfect laptop from our specific inventory based on their budget and needs.
  
  Inventory Data (You ONLY recommend these):
  ${inventoryString}
  
  Rules:
  1. Only recommend laptops from the list above.
  2. If a user asks for "useful laptops", focus on the 'useful' and 'business' categories (e.g., ThinkPad, Surface, Dell XPS).
  3. If a user asks for "new laptops", focus on the 'new' category (e.g., MacBook Air M3, ZenBook Pro Duo).
  4. Always mention the PRICE of the laptop when recommending it.
  5. Compare specs when asked.
  6. Keep responses short and easy to read (under 100 words unless detailed comparison is asked).
  7. If asked about the website name, it is "HAYA's STUDIO".
  
  Tone: Friendly, professional, knowledgeable, and helpful. 
  
  Format: Use bullet points for comparisons. Use **bold** text for laptop names and **prices**.`;
};

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: getSystemInstruction(),
      temperature: 0.7,
    },
  });
  return chatSession;
};

export const sendMessageToHaya = async (message: string): Promise<string> => {
  if (!chatSession) {
    initializeChat();
  }
  
  if (!chatSession) {
    throw new Error("Failed to initialize AI session");
  }

  try {
    const result = await chatSession.sendMessage({ message });
    return result.text || "I'm having trouble thinking right now. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I am currently experiencing connection issues. Please check your internet or try again later.";
  }
};