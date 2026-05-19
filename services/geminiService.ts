
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getBunRecommendation = async (mood: string, timeOfDay: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Saya sedang merasa ${mood} di waktu ${timeOfDay}. Berikan rekomendasi varian produk Roti Noh yang cocok untuk saya.`,
    config: {
      systemInstruction: "You are an expert bakery sommelier for 'Roti Noh'. Recommend a product variation (Classic Coffee Bun, Premium Cheese Cake, Red Velvet Cake, or Salted Caramel Bun) based on the user's mood and time. Provide response in Indonesian JSON format.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendation: { type: Type.STRING, description: "Name of the product" },
          reason: { type: Type.STRING, description: "Why this fits the mood" },
          pairing: { type: Type.STRING, description: "Suggested drink pairing" }
        },
        required: ["recommendation", "reason", "pairing"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};
