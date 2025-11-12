import React from 'react';
import type { AppAlert } from '../types/Counter';

interface Props { alerts: AppAlert[]; onClose: (id: string) => void; }

const variantStyles: Record<string, string> = {
  success: 'bg-green-100 border-green-400 text-green-800',
  info: 'bg-blue-100 border-blue-400 text-blue-800',
  warning: 'bg-yellow-100 border-yellow-400 text-yellow-800',
  error: 'bg-red-100 border-red-400 text-red-800',
};

export const Alerts: React.FC<Props> = ({ alerts, onClose }) => {
  return (
    <div className="fixed top-4 right-4 flex flex-col gap-3 z-50 max-w-sm">
      {alerts.map(a => (
        <div
          key={a.id}
          className={`border rounded-lg shadow px-4 py-3 text-sm flex items-start gap-3 animate-fade-in ${variantStyles[a.kind]}`}
        >
          <div className="flex-1">{a.message}</div>
          <button
            onClick={() => onClose(a.id)}
            className="text-xs font-bold opacity-70 hover:opacity-100 transition"
          >×</button>
        </div>
      ))}
    </div>
  );
};

export default Alerts;