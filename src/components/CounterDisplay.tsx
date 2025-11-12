import React from 'react';

interface Props { value: number; max?: number; }

const CounterDisplay: React.FC<Props> = ({ value, max }) => {
  const percent = max !== undefined && max > 0 ? Math.min(100, (value / max) * 100) : undefined;
  return (
    <div className="w-full bg-white/60 backdrop-blur border border-gray-200 rounded-2xl p-6 shadow-lg flex flex-col items-center gap-4">
      <h2 className="text-xl font-semibold text-gray-700">Valor Actual</h2>
      <div className="text-7xl font-mono font-bold tracking-tight text-brand-700 drop-shadow-sm">{value}</div>
      {max !== undefined && (
        <div className="w-full">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>0</span><span>Límite: {max}</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              style={{ width: `${percent}%` }}
              className="h-full bg-gradient-to-r from-brand-400 to-brand-600 transition-all duration-300"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CounterDisplay;