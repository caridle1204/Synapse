import { GoogleGenAI, Type, Schema } from "@google/genai";
import { RefinedKnowledge, RedundancyType } from '../types';

const apiKey = process.env.API_KEY || '';

// Mock response for fallback/demo purposes if API key is missing or fails
const MOCK_RESPONSE: RefinedKnowledge = {
  summary: "Agentic AI shifts data systems from passive warehouses to active understanding engines. The core challenge is 'Semantic Information Condensation'—extracting high-value knowledge from massive, redundant multimodal datasets to optimize inference efficiency.",
  keyConcepts: ["Agentic AI", "Semantic Condensation", "Active Knowledge", "Inference Efficiency"],
  actionableInsights: [
    "Implement dynamic KV cache eviction strategies.",
    "Utilize sparse attention mechanisms for context processing.",
    "Adopt knowledge distillation for converting raw data to semantic nodes."
  ],
  redundancyAnalysis: [
    { type: RedundancyType.DATA_SOURCE, description: "Removed repetitive definitions of 'legacy systems'.", savedTokens: 45 },
    { type: RedundancyType.CONTEXT, description: "Condensed overlapping context windows regarding 'passive storage'.", savedTokens: 120 },
    { type: RedundancyType.COT, description: "Streamlined reasoning steps about 'data mountains'.", savedTokens: 60 }
  ],
  metrics: {
    originalTokenCount: 350,
    refinedTokenCount: 85,
    densityScore: 92
  }
};

const ai = new GoogleGenAI({ apiKey });

export const condenseInformation = async (inputText: string): Promise<RefinedKnowledge> => {
  if (!apiKey) {
    console.warn("No API key found, returning mock data.");
    return new Promise(resolve => setTimeout(() => resolve(MOCK_RESPONSE), 2000));
  }

  const modelId = "gemini-3-flash-preview";
  
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      summary: { type: Type.STRING, description: "A highly condensed, semantic-rich summary of the input." },
      keyConcepts: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "List of 3-5 core concepts extracted."
      },
      actionableInsights: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "Direct, usable knowledge points for an agent."
      },
      redundancyAnalysis: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            type: { type: Type.STRING, description: "One of: Data Source Redundancy, Context Redundancy, KV Cache Redundancy, Parameter Redundancy, Chain-of-Thought Redundancy" },
            description: { type: Type.STRING, description: "What specifically was removed or condensed." },
            savedTokens: { type: Type.INTEGER, description: "Estimated number of tokens saved." }
          },
          required: ["type", "description", "savedTokens"]
        }
      },
      metrics: {
        type: Type.OBJECT,
        properties: {
          originalTokenCount: { type: Type.INTEGER },
          refinedTokenCount: { type: Type.INTEGER },
          densityScore: { type: Type.INTEGER, description: "A score from 0-100 representing information density." }
        },
        required: ["originalTokenCount", "refinedTokenCount", "densityScore"]
      }
    },
    required: ["summary", "keyConcepts", "actionableInsights", "redundancyAnalysis", "metrics"]
  };

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `
        Act as an advanced 'Semantic Information Condensation' system for Agentic AI.
        
        Analyze the following raw input text. 
        Your goal is to distill it into a "Knowledge Unit" suitable for efficient LLM inference.
        
        Identify redundancies based on the following theoretical framework:
        1. Data Source Redundancy (Repetitive patterns, noise)
        2. Context Redundancy (Low-value tokens in the context window)
        3. KV Cache/Parameter/CoT Redundancy (Inefficient representation)
        
        RAW INPUT:
        """${inputText}"""
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.2, // Low temperature for precision
      }
    });

    const resultText = response.text;
    if (!resultText) throw new Error("Empty response from model");
    
    // Parse the JSON. The model is constrained by schema, but safety first.
    return JSON.parse(resultText) as RefinedKnowledge;

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback to mock if API fails (common in demos without valid keys)
    return MOCK_RESPONSE;
  }
};