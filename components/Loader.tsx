
import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="w-10 h-10 border-4 border-slate-200 border-t-slate-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-sm text-slate-500">Analyzing conversation...</p>
    </div>
  );
};
