
import { GoogleGenAI, Type } from "@google/genai";
import { GenerationResult } from "../types";

export const generateMarketingCopy = async (input: string): Promise<GenerationResult> => {
  // Fix: Use process.env.API_KEY directly without fallbacks as per strict SDK guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a high-converting landing page headline, subheadline, and call-to-action for a SaaS product described as follows: ${input}. 
    Make it punchy, modern, and compelling.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          headline: { 
            type: Type.STRING,
            description: "A high-impact headline for the product."
          },
          subheadline: { 
            type: Type.STRING,
            description: "A persuasive subheadline that expands on the headline."
          },
          cta: { 
            type: Type.STRING,
            description: "Short, action-oriented text for the primary button."
          }
        },
        propertyOrdering: ["headline", "subheadline", "cta"]
      }
    }
  });

  // Fix: Extract text using the property directly (not as a method) and trim whitespace
  const text = response.text;
  if (!text) throw new Error("Empty response from AI");
  
  return JSON.parse(text.trim()) as GenerationResult;
};
