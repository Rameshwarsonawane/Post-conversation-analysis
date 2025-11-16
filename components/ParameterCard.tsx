
import React from 'react';
import { type AnalysisParameter } from '../types';
import { CheckCircleIcon, XCircleIcon } from './icons';

interface ParameterCardProps {
  title: string;
  data: AnalysisParameter;
  valueText?: string;
}

const getScoreColor = (score: number) => {
  if (score >= 8) return 'text-green-500';
  if (score >= 5) return 'text-yellow-500';
  return 'text-red-500';
};

export const ParameterCard: React.FC<ParameterCardProps> = ({ title, data, valueText }) => {
  const scoreColor = getScoreColor(data.score);

  return (
    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start">
          <h4 className="font-semibold text-slate-700">{title}</h4>
          {valueText ? (
            <span className={`text-sm font-bold capitalize px-2 py-0.5 rounded-full ${title === 'User Sentiment' ? (data.score > 6 ? 'bg-green-100 text-green-800' : data.score < 5 ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800') : 'bg-slate-100 text-slate-700'}`}>
              {valueText}
            </span>
          ) : (
            <span className={`text-xl font-bold ${scoreColor}`}>
              {data.score}<span className="text-sm text-slate-400">/10</span>
            </span>
          )}
        </div>
        <p className="text-sm text-slate-500 mt-2">{data.justification}</p>
      </div>
    </div>
  );
};

interface BooleanParameterCardProps {
    title: string;
    data: AnalysisParameter;
    value: boolean;
}

export const BooleanParameterCard: React.FC<BooleanParameterCardProps> = ({ title, data, value }) => {
    return (
      <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <h4 className="font-semibold text-slate-700">{title}</h4>
            <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full ${value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {value ? <CheckCircleIcon className="h-4 w-4" /> : <XCircleIcon className="h-4 w-4" />}
              <span className="text-sm font-bold">{value ? 'Yes' : 'No'}</span>
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-2">{data.justification}</p>
        </div>
      </div>
    );
}
