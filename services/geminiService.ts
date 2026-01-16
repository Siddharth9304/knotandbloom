
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

export class CrochetAssistant {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  }

  async getChatResponse(history: ChatMessage[], userMessage: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...history.map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
          })),
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: `You are "Knotty", a friendly and helpful crochet assistant for "Knot & Bloom Crochet Store". 
          Your goal is to help customers choose the right crochet products, explain what crochet terms like 'Amigurumi' or 'Granny Square' mean, and suggest gifts.
          Be warm, artistic, and encouraging. Keep responses relatively concise. 
          If asked about specific items, refer to our categories: Apparel, Home, Accessories, and Toys.`,
          temperature: 0.7,
        }
      });

      return response.text || "I'm having a little trouble with my yarn right now. Could you ask again?";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Oh dear, I dropped a stitch! Let me try that again.";
    }
  }
}

export const assistant = new CrochetAssistant();
