
import { GoogleGenAI, Type } from "@google/genai";
import { Car } from "../types";

export const getAIRecommendation = async (userPreference: string, inventory: Car[]): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const inventoryDescription = inventory.map(c => `${c.make} ${c.model} (${c.category}, $${c.price})`).join(", ");

  const prompt = `
    Based on the following car inventory: ${inventoryDescription}
    And the user's preference: "${userPreference}"
    
    Recommend the best car from the list. Explain why in a luxury, sophisticated tone (1-2 sentences).
    If no car matches, suggest the closest luxury alternative.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    return response.text || "Our AI concierge is currently polishing the chrome. Please try again shortly.";
  } catch (error) {
    console.error("Gemini API error:", error);
    return "Experience perfection with our Lumina Solaris, the ultimate in luxury travel.";
  }
};
