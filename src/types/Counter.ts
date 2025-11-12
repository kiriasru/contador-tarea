export interface CounterState {
  value: number;
  max?: number; 
}

export type AlertKind = 'success' | 'info' | 'warning' | 'error';

export interface AppAlert {
  id: string;
  kind: AlertKind;
  message: string;
  timeout?: number;
}