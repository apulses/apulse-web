export type AlertSeverity = 'success' | 'error' | 'warning' | 'info';

export interface AlertOptions {
  message: string;
  severity?: AlertSeverity;
  duration?: number | null;
}

export interface AlertState extends AlertOptions {
  id: string;
  severity: AlertSeverity;
  duration: number | null;
}

export interface AlertContextValue {
  alert: AlertState | null;
  showAlert: (options: AlertOptions) => void;
  closeAlert: () => void;
}
