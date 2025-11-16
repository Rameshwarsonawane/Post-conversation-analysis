
import React from 'react';
import { type AnalysisParameter } from '../types';
import { CheckCircleIcon, XCircleIcon } from './icons';

interface ParameterCardProps {
  title: string;
  data: AnalysisParameter;
  valueText?: string;
}

const getScoreColors = (score: number, type: 'border' | 'text' | 'bg' | 'icon') => {
  if (score >= 8) {
    return {
      border: 'border-green-500',
      text: 'text-green-600',
      bg: 'bg-green-100',
      icon: 'text-green-800',
    }[type];
  }
  if (score >= 5) {
     return {
      border: 'border-yellow-500',
      text: 'text-yellow-600',
      bg: 'bg-yellow-100',
      icon: 'text-yellow-800',
    }[type];
  }
  return {
      border: 'border-red-500',
      text: 'text-red-600',
      bg: 'bg-red-100',
      icon: 'text-red-800',
    }[type];
};

export const ParameterCard: React.FC<ParameterCardProps> = ({ title, data, valueText }) => {
  const scoreBorderColor = getScoreColors(data.score, 'border');
  const scoreTextColor = getScoreColors(data.score, 'text');

  const sentimentBgColor = data.score > 6 ? getScoreColors(8, 'bg') : data.score < 5 ? getScoreColors(2, 'bg') : getScoreColors(6, 'bg');
  const sentimentTextColor = data.score > 6 ? getScoreColors(8, 'icon') : data.score < 5 ? getScoreColors(2, 'icon') : getScoreColors(6, 'icon');


  return (
    <div className={`bg-white border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between shadow-sm border-t-4 ${scoreBorderColor} transition-all hover:shadow-md hover:-translate-y-1`}>
      <div>
        <div className="flex justify-between items-start">
          <h4 className="font-semibold text-slate-700">{title}</h4>
          {valueText ? (
            <span className={`text-sm font-bold capitalize px-2 py-0.5 rounded-full ${title === 'User Sentiment' ? `${sentimentBgColor} ${sentimentTextColor}` : 'bg-slate-100 text-slate-700'}`}>
              {valueText}
            </span>
          ) : (
            <span className={`text-xl font-bold ${scoreTextColor}`}>
              {data.score}<span className="text-sm text-slate-400">/10</span>
            </span>
          )}
        </div>
        <p className="text-sm text-slate-500 mt-2 leading-relaxed">{data.justification}</p>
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
    const scoreBorderColor = value ? getScoreColors(8, 'border') : getScoreColors(2, 'border');
    
    return (
      <div className={`bg-white border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between shadow-sm border-t-4 ${scoreBorderColor} transition-all hover:shadow-md hover:-translate-y-1`}>
        <div>
          <div className="flex justify-between items-start">
            <h4 className="font-semibold text-slate-700">{title}</h4>
            <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full ${value ? `${getScoreColors(8, 'bg')} ${getScoreColors(8, 'icon')}` : `${getScoreColors(2, 'bg')} ${getScoreColors(2, 'icon')}`}`}>
              {value ? <CheckCircleIcon className="h-4 w-4" /> : <XCircleIcon className="h-4 w-4" />}
              <span className="text-sm font-bold">{value ? 'Yes' : 'No'}</span>
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-2 leading-relaxed">{data.justification}</p>
        </div>
      </div>
    );
}
