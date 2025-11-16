import React, { useState, useCallback } from 'react';
import { ConversationInput } from './components/ConversationInput';
import { AnalysisResults } from './components/AnalysisResults';
import { Loader } from './components/Loader';
import { type Message, type AnalysisResult } from './types';
import { analyzeConversation } from './services/analysisService';
import { ChartBarSquareIcon, SparklesIcon } from './components/icons';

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
    } catch (err)
    {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please check the console.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-100/80 font-sans antialiased">
      <header className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg shadow-md">
                  <ChartBarSquareIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-800">Post-Conversation Analysis</h1>
                  <p className="text-sm text-slate-500">Django + React Edition</p>
                </div>
              </div>
            </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="lg:sticky lg:top-8">
            <ConversationInput onAnalyze={handleAnalyze} isLoading={isLoading} />
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200/80 min-h-[400px] flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <SparklesIcon className="h-7 w-7 text-indigo-500" />
              <h2 className="text-xl font-semibold text-slate-800">Analysis Report</h2>
            </div>

            {isLoading && <Loader />}
            
            {error && (
              <div className="text-center text-red-600 bg-red-50 p-4 rounded-lg border border-red-200">
                <p className="font-semibold">Analysis Failed</p>
                <p className="text-sm mt-1">{error}</p>
              </div>
            )}

            {!isLoading && !error && !analysisResult && (
              <div className="flex-grow flex flex-col items-center justify-center text-center text-slate-400 p-8 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                <ChartBarSquareIcon className="h-16 w-16 mb-4 text-slate-300" />
                <p className="font-medium text-slate-500">Your analysis results will appear here</p>
                <p className="text-sm">Paste a conversation and click "Analyze" to begin.</p>
              </div>
            )}
            
            {analysisResult && conversation && (
              <AnalysisResults results={analysisResult} conversation={conversation}/>
            )}
          </div>
        </div>
      </main>

       <footer className="text-center py-8 text-sm text-slate-500">
          <p>&copy; 2024 Kipps.AI Internship Assignment</p>
       </footer>
    </div>
  );
}
