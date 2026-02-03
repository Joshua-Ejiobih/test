
import { GoogleGenAI, Type } from "@google/genai";
import { Greeting } from "../types";

export const generateBeautifulGreeting = async (): Promise<Greeting> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Generate a uniquely beautiful, poetic, or culturally deep greeting. It should be evocative and aesthetically pleasing.",
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          text: {
            type: Type.STRING,
            description: "The main greeting word or short phrase (e.g., 'Namaste', 'Luminous Morning').",
          },
          subtext: {
            type: Type.STRING,
            description: "A short, poetic description or translation (e.g., 'The divine within me bows to the divine within you').",
          },
          language: {
            type: Type.STRING,
            description: "The language or origin of the greeting.",
          },
          themeColor: {
            type: Type.STRING,
            description: "A light pastel hex code for the background (e.g., '#F0F4FF').",
          },
          accentColor: {
            type: Type.STRING,
            description: "A complementary deep hex code for the text (e.g., '#1E293B').",
          }
        },
        required: ["text", "subtext", "language", "themeColor", "accentColor"]
      }
    }
  });

  try {
    return JSON.parse(response.text) as Greeting;
  } catch (error) {
    console.error("Failed to parse greeting:", error);
    return {
      text: "Hello",
      subtext: "A timeless connection between souls.",
      language: "English",
      themeColor: "#F8FAFC",
      accentColor: "#0F172A"
    };
  }
};
