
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
    <div className="space-y-8">
       {/* Overall Score */}
      <div>
        <h3 className="text-base font-semibold text-slate-500 mb-2 uppercase tracking-wider">Overall Satisfaction</h3>
        <div className="bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
            <div className="relative w-24 h-24">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                    <path className="text-indigo-100"
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none" stroke="currentColor" strokeWidth="3" />
                    <path className="text-indigo-500"
                        strokeDasharray={`${overall.userSatisfaction.score * 10}, 100`}
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-indigo-600">{overall.userSatisfaction.score}</span>
                    <span className="text-slate-500 font-medium text-sm">/10</span>
                </div>
            </div>
            <div className="flex-1 text-center sm:text-left">
                <h4 className="font-bold text-indigo-800 text-lg">User Satisfaction Score</h4>
                <p className="text-sm text-indigo-700">{overall.userSatisfaction.justification}</p>
            </div>
        </div>
      </div>


      {/* Analysis Details */}
      <div className="space-y-6">
        <div>
          <h3 className="text-base font-semibold text-slate-500 mb-3 uppercase tracking-wider">Conversation Quality</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ParameterCard title="Clarity" data={conversationQuality.clarity} />
            <ParameterCard title="Relevance" data={conversationQuality.relevance} />
            <ParameterCard title="Accuracy" data={conversationQuality.accuracy} />
            <ParameterCard title="Completeness" data={conversationQuality.completeness} />
          </div>
        </div>
        
        <div>
          <h3 className="text-base font-semibold text-slate-500 mb-3 uppercase tracking-wider">Interaction</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ParameterCard title="User Sentiment" data={interaction.sentiment} valueText={interaction.sentiment.sentiment} />
            <ParameterCard title="Empathy" data={interaction.empathy} />
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold text-slate-500 mb-3 uppercase tracking-wider">Resolution</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <BooleanParameterCard title="Issue Resolved" data={resolution.resolutionState} value={resolution.resolutionState.resolved} />
            <BooleanParameterCard title="Escalation Needed" data={resolution.escalationNeed} value={resolution.escalationNeed.escalation} />
          </div>
        </div>
        
        <div>
          <h3 className="text-base font-semibold text-slate-500 mb-3 uppercase tracking-wider">AI Ops</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ParameterCard title="Fallback Frequency" data={aiOps.fallbackFrequency} valueText={`${aiOps.fallbackFrequency.count} time(s)`} />
          </div>
        </div>
      </div>
      
       {/* Conversation Transcript */}
      <div>
        <h3 className="text-base font-semibold text-slate-500 mb-3 uppercase tracking-wider flex items-center gap-2">
            <ChatBubbleIcon className="h-5 w-5"/>
            Transcript
        </h3>
        <div className="space-y-4 max-h-96 overflow-y-auto bg-slate-50 p-4 rounded-lg border border-slate-200">
          {conversation.map((msg, index) => (
            <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? '' : 'flex-row-reverse'}`}>
              <div className={`p-2 rounded-full ${msg.sender === 'user' ? 'bg-slate-200' : 'bg-indigo-100'}`}>
                {msg.sender === 'user' ? <UserIcon className="h-5 w-5 text-slate-600"/> : <BotIcon className="h-5 w-5 text-indigo-600"/>}
              </div>
              <div className={`p-3 rounded-lg max-w-xs md:max-w-md ${msg.sender === 'user' ? 'bg-slate-200' : 'bg-indigo-100'}`}>
                  <p className={`text-sm ${msg.sender === 'user' ? 'text-slate-800' : 'text-indigo-900'}`}>{msg.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
