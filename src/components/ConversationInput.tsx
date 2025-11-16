
import React, { useState } from 'react';
import { type Message } from '../types';
import { PlayIcon } from './icons';

interface ConversationInputProps {
  onAnalyze: (conversation: Message[]) => void;
  isLoading: boolean;
}

const sampleConversation = [
  {"sender": "user", "message": "Hi, I need help with my order."},
  {"sender": "ai", "message": "Sure, can you please share your order ID?"},
  {"sender": "user", "message": "It's 12345."},
  {"sender": "ai", "message": "Thanks! Your order has been shipped and will arrive tomorrow."},
  {"sender": "user", "message": "Great, thank you!"}
];

export const ConversationInput: React.FC<ConversationInputProps> = ({ onAnalyze, isLoading }) => {
  const [jsonInput, setJsonInput] = useState<string>(JSON.stringify(sampleConversation, null, 2));
  const [error, setError] = useState<string | null>(null);

  const handleAnalyzeClick = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (!Array.isArray(parsed) || parsed.some(item => !item.sender || !item.message)) {
        throw new Error("Invalid format. Expected an array of {sender, message} objects.");
      }
      setError(null);
      onAnalyze(parsed);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON format.");
    }
  };
  
  const handleUseSample = () => {
    setJsonInput(JSON.stringify(sampleConversation, null, 2));
    setError(null);
  }

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200/80">
      <h2 className="text-xl font-semibold text-slate-800 mb-1">Conversation Log</h2>
      <p className="text-sm text-slate-500 mb-4">Paste your conversation JSON below or use our sample data.</p>
      
      <div className="relative">
        <textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder="Paste conversation JSON here..."
          className={`w-full h-80 p-4 border rounded-xl bg-slate-50 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-shadow ${error ? 'border-red-400 focus:ring-red-500' : 'border-slate-200'}`}
          disabled={isLoading}
        />
      </div>
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

      <div className="flex items-center justify-between mt-4 space-x-2">
        <button
          onClick={handleUseSample}
          disabled={isLoading}
          className="px-4 py-2 text-sm font-semibold text-slate-600 bg-transparent rounded-lg hover:bg-slate-100 disabled:opacity-50 transition-colors"
        >
          Use Sample
        </button>
        <button
          onClick={handleAnalyzeClick}
          disabled={isLoading}
          className="flex items-center justify-center w-full sm:w-auto px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg shadow-md hover:from-indigo-700 hover:to-purple-700 disabled:from-slate-400 disabled:to-slate-400 disabled:cursor-not-allowed transform hover:scale-105 transition-all"
        >
          {isLoading ? (
            'Analyzing...'
          ) : (
            <>
              <PlayIcon className="h-5 w-5 mr-2" />
              Analyze Conversation
            </>
          )}
        </button>
      </div>
    </div>
  );
};
