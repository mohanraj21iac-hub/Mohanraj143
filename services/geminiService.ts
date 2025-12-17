import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateRoadmap = async (focusArea: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key missing. Please set REACT_APP_GEMINI_API_KEY.";
  }

  const prompt = `
    You are a CTO and Senior Product Manager for a new Anime Streaming Platform called "AniStream Pro".
    
    Task: Create a detailed, actionable roadmap section for: "${focusArea}".
    
    Context:
    - Target: International (13-35), Japan, SE Asia (Mobile-first).
    - Tech Stack: React (Frontend), Node.js/Python (Backend), PostgreSQL/MySQL (Database).
    - Features: Auth, Search, 4K Streaming, Watchlist, Social, Ads + Subscriptions.
    
    Requirements:
    - Use Markdown formatting with bold headers.
    - Be practical, not theoretical.
    - Mention specific technologies where applicable (e.g., FFmpeg for transcoding, AWS S3/CloudFront for CDN).
    - If "Technical Infrastructure" is requested, discuss the trade-offs between Node.js and Python for this use case.
    - If "Business" is requested, mention licensing tiers and ad-providers.
    - Keep it concise but information-dense.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No roadmap generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `Failed to generate roadmap: ${error instanceof Error ? error.message : 'Unknown error'}`;
  }
};