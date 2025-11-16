
export interface Message {
  sender: 'user' | 'ai';
  message: string;
}

export interface AnalysisParameter {
  score: number;
  justification: string;
}

export interface AnalysisResult {
  conversationQuality: {
    clarity: AnalysisParameter;
    relevance: AnalysisParameter;
    accuracy: AnalysisParameter;
    completeness: AnalysisParameter;
  };
  interaction: {
    sentiment: AnalysisParameter & { sentiment: 'positive' | 'neutral' | 'negative' };
    empathy: AnalysisParameter;
  };
  resolution: {
    resolutionState: AnalysisParameter & { resolved: boolean };
    escalationNeed: AnalysisParameter & { escalation: boolean };
  };
  aiOps: {
    fallbackFrequency: AnalysisParameter & { count: number };
  };
  overall: {
    userSatisfaction: AnalysisParameter;
  };
}
