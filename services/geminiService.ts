
import { GoogleGenAI, Type } from "@google/genai";
import { UserIntent, IntentAction } from "../types";
import { SYSTEM_PROMPT } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const resolveIntent = async (input: string): Promise<UserIntent | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Parse this intent into a structured JSON object: "${input}"`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            action: { type: Type.STRING, enum: ['SWAP', 'BUY', 'SELL', 'STAKE', 'BRIDGE', 'UNKNOWN'] },
            fromAsset: { type: Type.STRING },
            toAsset: { type: Type.STRING },
            amount: { type: Type.NUMBER },
            chain: { type: Type.STRING },
            originalText: { type: Type.STRING }
          },
          required: ["action", "originalText"]
        }
      }
    });

    const json = JSON.parse(response.text || '{}');
    return {
      ...json,
      originalText: input
    };
  } catch (error) {
    console.error("Intent Resolution Error:", error);
    return null;
  }
};

export const getMarketInsight = async (asset: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a 2-sentence market insight for ${asset} based on current hypothetical bullish sentiment.`,
      config: {
        systemInstruction: "You are a crypto market analyst. Be concise and professional."
      }
    });
    return response.text || "Unable to fetch insight at this moment.";
  } catch (error) {
    console.error("Market Insight Error:", error);
    return "Market data temporarily unavailable.";
  }
};
