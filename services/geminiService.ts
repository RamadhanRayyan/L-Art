
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";

export const getChefRecommendation = async (userPreference: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const menuContext = MENU_ITEMS.map(item => `${item.name}: ${item.description} (${item.category})`).join('\n');
  
  const prompt = `
    You are the head chef of 'L'Art Culinaire', a luxury fine-dining restaurant. 
    Below is our menu:
    ${menuContext}

    A guest says: "${userPreference}"
    
    Based on their preference, recommend exactly ONE dish from our menu. 
    Explain why you chose it in a sophisticated, inviting tone. 
    Keep the response under 100 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "I recommend our Wagyu Ribeye, a classic choice for any gourmet lover.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Our Chef suggests the Truffle Burrata today for a light and exquisite start.";
  }
};
