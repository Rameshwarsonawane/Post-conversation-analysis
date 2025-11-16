import { type Message, type AnalysisResult } from '../types';

export async function analyzeConversation(conversation: Message[]): Promise<AnalysisResult> {
  try {
    const response = await fetch('/api/analyze/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(conversation),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `API request failed with status ${response.status}`);
    }

    const result: AnalysisResult = await response.json();
    return result;
  } catch (error) {
    console.error("Error calling analysis API:", error);
    throw new Error(error instanceof Error ? error.message : "An unknown network error occurred.");
  }
}
