
import React, { useState, useCallback } from 'react';
import { ConversationInput } from './components/ConversationInput';
import { AnalysisResults } from './components/AnalysisResults';
import { Loader } from './components/Loader';
import { type Message, type AnalysisResult } from './types';
import { analyzeConversation } from './services/analysisService';
import { DocumentTextIcon, SparklesIcon } from './components/icons';

export default function App(): React.ReactElement {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [conversation, setConversation] = useState<Message[] | null>(null);

  const handleAnalyze = useCallback(async (conv: Message[]) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    setConversation(conv);

    try {
      const result = await analyzeConversation(conv);
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please check the console.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-slate-800 p-2 rounded-lg">
                <DocumentTextIcon className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">Post-Conversation Analysis</h1>
                <p className="text-sm text-slate-500">Powered by Gemini</p>
              </div>
            </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="lg:sticky lg:top-8">
            <ConversationInput onAnalyze={handleAnalyze} isLoading={isLoading} />
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200/80 min-h-[400px] flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <SparklesIcon className="h-6 w-6 text-indigo-500" />
              <h2 className="text-lg font-semibold text-slate-800">Analysis Report</h2>
            </div>

            {isLoading && <Loader />}
            
            {error && (
              <div className="text-center text-red-500 bg-red-50 p-4 rounded-lg">
                <p className="font-semibold">Analysis Failed</p>
                <p className="text-sm mt-1">{error}</p>
              </div>
            )}

            {!isLoading && !error && !analysisResult && (
              <div className="flex-grow flex flex-col items-center justify-center text-center text-slate-400 p-8 border-2 border-dashed border-slate-200 rounded-xl">
                <DocumentTextIcon className="h-12 w-12 mb-2" />
                <p className="font-medium">Your analysis results will appear here.</p>
                <p className="text-sm">Paste a conversation and click "Analyze" to begin.</p>
              </div>
            )}
            
            {analysisResult && conversation && (
              <AnalysisResults results={analysisResult} conversation={conversation}/>
            )}
          </div>
        </div>
      </main>

       <footer className="text-center py-6 text-sm text-slate-500">
          <p>Kipps.AI Internship Assignment Submission</p>
       </footer>
    </div>
  );
}