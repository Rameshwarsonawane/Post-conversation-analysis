
import { GoogleGenAI, Type } from "@google/genai";
import { type Message, type AnalysisResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        conversationQuality: {
            type: Type.OBJECT,
            properties: {
                clarity: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER, description: "Score from 1-10 on how clear and easy to understand the AI's responses were." },
                        justification: { type: Type.STRING, description: "Brief justification for the clarity score." }
                    },
                    required: ["score", "justification"]
                },
                relevance: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER, description: "Score from 1-10 on whether the AI stayed on topic." },
                        justification: { type: Type.STRING, description: "Brief justification for the relevance score." }
                    },
                    required: ["score", "justification"]
                },
                accuracy: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER, description: "Score from 1-10 on the factual accuracy of the AI's responses." },
                        justification: { type: Type.STRING, description: "Brief justification for the accuracy score." }
                    },
                    required: ["score", "justification"]
                },
                completeness: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER, description: "Score from 1-10 on whether the AI provided complete answers." },
                        justification: { type: Type.STRING, description: "Brief justification for the completeness score." }
                    },
                    required: ["score", "justification"]
                },
            },
            required: ["clarity", "relevance", "accuracy", "completeness"]
        },
        interaction: {
            type: Type.OBJECT,
            properties: {
                sentiment: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER, description: "Score from 1-10 representing the intensity of the user's sentiment." },
                        justification: { type: Type.STRING, description: "Brief justification for the sentiment analysis." },
                        sentiment: { type: Type.STRING, enum: ["positive", "neutral", "negative"], description: "The overall user sentiment."}
                    },
                    required: ["score", "justification", "sentiment"]
                },
                empathy: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER, description: "Score from 1-10 on how well the AI responded with empathy when needed." },
                        justification: { type: Type.STRING, description: "Brief justification for the empathy score." }
                    },
                    required: ["score", "justification"]
                },
            },
            required: ["sentiment", "empathy"]
        },
        resolution: {
            type: Type.OBJECT,
            properties: {
                resolutionState: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER, description: "Score from 1-10 on the confidence of resolution." },
                        justification: { type: Type.STRING, description: "Brief justification for the resolution state." },
                        resolved: { type: Type.BOOLEAN, description: "Was the user's issue resolved in the conversation?" }
                    },
                    required: ["score", "justification", "resolved"]
                },
                escalationNeed: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER, description: "Score from 1-10 on the necessity of escalation." },
                        justification: { type: Type.STRING, description: "Brief justification for the escalation need." },
                        escalation: { type: Type.BOOLEAN, description: "Should this chat be escalated to a human?" }
                    },
                    required: ["score", "justification", "escalation"]
                },
            },
            required: ["resolutionState", "escalationNeed"]
        },
        aiOps: {
            type: Type.OBJECT,
            properties: {
                fallbackFrequency: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER, description: "Score from 1-10 (lower is better) based on fallback count. 10 if 0 fallbacks." },
                        justification: { type: Type.STRING, description: "Brief justification for the fallback frequency score." },
                        count: { type: Type.INTEGER, description: "Count how many times AI used a fallback (e.g., 'I don't know')." }
                    },
                    required: ["score", "justification", "count"]
                }
            },
            required: ["fallbackFrequency"]
        },
        overall: {
            type: Type.OBJECT,
            properties: {
                userSatisfaction: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER, description: "An overall user satisfaction score from 1-10, computed as an average of key parameters." },
                        justification: { type: Type.STRING, description: "A summary of the overall conversation quality and user satisfaction." }
                    },
                    required: ["score", "justification"]
                }
            },
            required: ["userSatisfaction"]
        }
    },
    required: ["conversationQuality", "interaction", "resolution", "aiOps", "overall"]
};


export async function analyzeConversation(conversation: Message[]): Promise<AnalysisResult> {
  const conversationText = conversation
    .map(msg => `${msg.sender}: ${msg.message}`)
    .join('\n');

  const prompt = `
    As an expert conversation analyst, your task is to perform a post-conversation analysis on the following chat log between an AI agent and a human user.
    
    Please evaluate the conversation based on the following parameters and provide a score from 1 to 10 for each, along with a brief justification.
    A score of 1 is the worst, and 10 is the best.

    The parameters are:
    - Conversation Quality:
      - Clarity: Was the AI's response clear and easy to understand?
      - Relevance: Did the AI stay on topic?
      - Accuracy: Were the AI's responses factually correct?
      - Completeness: Did the AI provide a complete answer?
    - Interaction:
      - Sentiment: Determine the user's sentiment (positive, neutral, negative) and its intensity.
      - Empathy: Did the AI respond empathetically when needed?
    - Resolution:
      - Resolution Rate: Was the issue resolved in the conversation?
      - Escalation Need: Should this chat be escalated to a human?
    - AI Ops:
      - Fallback Frequency: Count how many times the AI used a fallback phrase (e.g., "I don't know", "I can't help with that").
    - Overall:
      - User Satisfaction Score: Compute a final score representing overall user satisfaction.
    
    Conversation Log:
    ---
    ${conversationText}
    ---

    Provide your analysis in the required JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result as AnalysisResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if(error instanceof Error && error.message.includes('API_KEY')) {
        throw new Error("API Key is not valid. Please check your .env file or environment variables.");
    }
    throw new Error("Failed to get analysis from Gemini API.");
  }
}
