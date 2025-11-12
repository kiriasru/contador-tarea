import React, { useState } from 'react';

interface Props {
  value: number;
  max?: number;
  setMax: (max?: number) => void;
  onInc: () => void;
  onDec: () => void;
  onReset: () => void;
}

const CounterControls: React.FC<Props> = ({ value, max, setMax, onInc, onDec, onReset }) => {
  const [localMax, setLocalMax] = useState<string>(max?.toString() ?? '');

  const applyMax = () => {
    if (localMax.trim() === '') {
      setMax(undefined);
      return;
    }
    const n = Number(localMax);
    setMax(Number.isFinite(n) ? n : undefined);
  };

  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-3 gap-3">
        <button onClick={onDec} className="px-4 py-3 rounded-xl font-semibold bg-red-500 hover:bg-red-600 text-white shadow active:scale-95">-1</button>
        <button onClick={onInc} className="px-4 py-3 rounded-xl font-semibold bg-green-500 hover:bg-green-600 text-white shadow active:scale-95">+1</button>
        <button onClick={onReset} className="px-4 py-3 rounded-xl font-semibold bg-gray-700 hover:bg-gray-800 text-white shadow active:scale-95">Reset</button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-2 shadow">
        <label className="text-sm font-medium text-gray-600">Límite (opcional)</label>
        <div className="flex gap-2">
          <input
            type="number"
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            value={localMax}
            min={0}
            onChange={e => setLocalMax(e.target.value)}
            placeholder="Ej: 100"
          />
          <button
            onClick={applyMax}
            className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow active:scale-95"
          >Aplicar</button>
        </div>
        <p className="text-xs text-gray-500">Actual: {max ?? 'sin límite'} | Valor: {value}</p>
      </div>
    </div>
  );
};

export default CounterControls;
