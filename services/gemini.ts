
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { TripPhase, TripData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIInsight = async (phase: TripPhase, data: TripData): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a proactive AI travel assistant called Nomad. 
      Analyze this ${phase} phase for a trip to ${data.destination}. 
      Current stats: Budget $${data.budget}, Spent $${data.spent}. 
      Generate a concise, friendly, and predictive 2-sentence advice for the user's dashboard.
      Focus on predictive value: if pre-trip, predict traffic to airport. If during, predict weather/crowds.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || "I'm optimizing your experience.";
  } catch (error) {
    return "Analyzing local trends to optimize your itinerary...";
  }
};

export const getGroundedAdvice = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    
    const links = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => chunk.web)
      .filter(Boolean) || [];
      
    return {
      text: response.text,
      links: links
    };
  } catch (error) {
    console.error("Search Grounding Error:", error);
    return { text: "I couldn't fetch live data right now. Please try again.", links: [] };
  }
};

export const getPlaceSuggestions = async (location: string, type: string, lat?: number, lng?: number) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite-latest",
      contents: `Find high-rated ${type} in ${location}.`,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: lat && lng ? { latitude: lat, longitude: lng } : undefined
          }
        }
      },
    });

    const links = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => chunk.maps)
      .filter(Boolean) || [];

    return {
      text: response.text,
      links: links
    };
  } catch (error) {
    console.error("Maps Grounding Error:", error);
    return { text: "I'm having trouble finding specific places right now.", links: [] };
  }
};

export const createChatSession = (data: TripData) => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are Nomad, an adaptive AI travel assistant. 
      Current Trip Context: Destination ${data.destination}, Origin ${data.origin}, Budget $${data.budget}.
      Your goal is to be predictive, helpful, and concise. Always suggest specific actions.`,
    },
  });
};
