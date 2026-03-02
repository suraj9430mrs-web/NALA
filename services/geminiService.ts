
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const refineTaskDescription = async (rawNeed: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user has a need: "${rawNeed}". 
    NALA is a service-first platform where "runners" solve real-world problems. 
    Refine this into a clear, concise instruction for a human runner. 
    Focus on what needs to be done, potential local spots to check, and any safety/trust considerations.
    Keep it under 100 words.`,
  });
  return response.text;
};

export const getLocalRecommendations = async (location: string, task: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Find local businesses or spots in ${location} that can help solve this: ${task}.`,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });
  
  const grounding = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  return {
    text: response.text,
    sources: grounding
  };
};
