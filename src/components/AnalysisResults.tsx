
import React from 'react';
import { type AnalysisResult, type Message } from '../types';
import { ParameterCard, BooleanParameterCard } from './ParameterCard';
import { ChatBubbleIcon, UserIcon, BotIcon } from './icons';

interface AnalysisResultsProps {
  results: AnalysisResult;
  conversation: Message[];
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ results, conversation }) => {
  const { conversationQuality, interaction, resolution, aiOps, overall } = results;

  return (
    <div className="space-y-10">
      <div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 flex flex-col sm:flex-row items-center gap-6 text-white shadow-2xl shadow-slate-900/10">
            <div className="relative w-28 h-28 flex-shrink-0">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                    <path className="text-slate-700"
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none" stroke="currentColor" strokeWidth="2.5" />
                    <path className="text-indigo-400"
                        strokeDasharray={`${overall.userSatisfaction.score * 10}, 100`}
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-white">{overall.userSatisfaction.score}</span>
                    <span className="text-slate-400 font-medium text-base mt-1">/10</span>
                </div>
            </div>
            <div className="flex-1 text-center sm:text-left">
                <h3 className="font-bold text-white text-xl">Overall User Satisfaction</h3>
                <p className="text-sm text-slate-300 mt-1">{overall.userSatisfaction.justification}</p>
            </div>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <h3 className="text-base font-semibold text-slate-500 mb-4 uppercase tracking-wider">Conversation Quality</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ParameterCard title="Clarity" data={conversationQuality.clarity} />
            <ParameterCard title="Relevance" data={conversationQuality.relevance} />
            <ParameterCard title="Accuracy" data={conversationQuality.accuracy} />
            <ParameterCard title="Completeness" data={conversationQuality.completeness} />
          </div>
        </div>
        
        <div>
          <h3 className="text-base font-semibold text-slate-500 mb-4 uppercase tracking-wider">Interaction</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ParameterCard title="User Sentiment" data={interaction.sentiment} valueText={interaction.sentiment.sentiment} />
            <ParameterCard title="Empathy" data={interaction.empathy} />
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold text-slate-500 mb-4 uppercase tracking-wider">Resolution</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <BooleanParameterCard title="Issue Resolved" data={resolution.resolutionState} value={resolution.resolutionState.resolved} />
            <BooleanParameterCard title="Escalation Needed" data={resolution.escalationNeed} value={resolution.escalationNeed.escalation} />
          </div>
        </div>
        
        <div>
          <h3 className="text-base font-semibold text-slate-500 mb-4 uppercase tracking-wider">AI Ops</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ParameterCard title="Fallback Frequency" data={aiOps.fallbackFrequency} valueText={`${aiOps.fallbackFrequency.count} time(s)`} />
          </div>
        </div>
      </div>
      
      <div>
        <h3 className="text-base font-semibold text-slate-500 mb-4 uppercase tracking-wider flex items-center gap-2">
            <ChatBubbleIcon className="h-5 w-5"/>
            Transcript
        </h3>
        <div className="space-y-4 max-h-96 overflow-y-auto bg-slate-50/80 p-4 rounded-lg border border-slate-200">
          {conversation.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'ai' && (
                <div className="p-1.5 rounded-full bg-indigo-500 text-white flex-shrink-0">
                  <BotIcon className="h-5 w-5"/>
                </div>
              )}
              <div className={`p-3 rounded-xl max-w-sm ${msg.sender === 'user' ? 'bg-slate-700 text-white rounded-br-none' : 'bg-slate-200 text-slate-800 rounded-bl-none'}`}>
                  <p className="text-sm">{msg.message}</p>
              </div>
               {msg.sender === 'user' && (
                <div className="p-1.5 rounded-full bg-slate-200 text-slate-600 flex-shrink-0">
                  <UserIcon className="h-5 w-5"/>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
