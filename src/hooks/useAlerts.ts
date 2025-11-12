import { useCallback, useState } from 'react';
import type { AppAlert, AlertKind } from '../types/Counter';

const genId = () => Math.random().toString(36).slice(2);

export default function useAlerts() {
  const [alerts, setAlerts] = useState<AppAlert[]>([]);

  const remove = useCallback((id: string) => {
    setAlerts(a => a.filter(x => x.id !== id));
  }, []);

  const push = useCallback((kind: AlertKind, message: string, timeout = 3000) => {
    const alert: AppAlert = { id: genId(), kind, message, timeout };
    setAlerts(a => [...a, alert]);
    if (timeout > 0) {
      setTimeout(() => remove(alert.id), timeout);
    }
  }, [remove]);

  return { alerts, push, remove };
}