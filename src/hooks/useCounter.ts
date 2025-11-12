import { useState, useCallback } from 'react';
import type { CounterState } from '../types/Counter';
import useAlerts from './useAlerts';

export default function useCounter(initial = 0) {
  const { alerts, push, remove } = useAlerts();
  const [state, setState] = useState<CounterState>({ value: initial, max: undefined });

  const setMax = useCallback((max?: number) => {
    if (max === undefined || Number.isNaN(max)) {
      setState(s => ({ ...s, max: undefined }));
      push('info', 'Límite eliminado');
      return;
    }
    if (max < 0) {
      push('error', 'El límite debe ser positivo');
      return;
    }
    if (max < state.value) {
      push('warning', 'El límite es menor que el valor actual');
    }
    setState(s => ({ ...s, max }));
    push('success', `Nuevo límite: ${max}`);
  }, [state.value, push]);

  const increment = useCallback(() => {
    setState(s => {
      const next = s.value + 1;
      if (s.max !== undefined && next > s.max) {
        push('warning', 'No puede superar el límite');
        return s;
      }
      return { ...s, value: next };
    });
  }, [push]);

  const decrement = useCallback(() => {
    setState(s => {
      const next = s.value - 1;
      if (next < 0) {
        push('error', 'El contador no puede ser negativo');
        return s;
      }
      return { ...s, value: next };
    });
  }, [push]);

  const reset = useCallback(() => {
    setState(s => ({ ...s, value: 0 }));
    push('info', 'Reiniciado a 0');
  }, [push]);

  return {
    value: state.value,
    max: state.max,
    setMax,
    increment,
    decrement,
    reset,
    alerts,
    push,
    remove
  };
}