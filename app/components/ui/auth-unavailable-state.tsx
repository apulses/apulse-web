import { Alert, Button } from '@mui/material';

interface AuthUnavailableStateProps {
  onRetry: () => void;
}

export function AuthUnavailableState({ onRetry }: AuthUnavailableStateProps) {
  return (
    <Alert
      severity="warning"
      action={
        <Button color="inherit" size="small" onClick={onRetry}>
          Retry
        </Button>
      }
    >
      We can’t verify your sign-in status right now. Check your connection and
      try again. This page stays protected until verification succeeds.
    </Alert>
  );
}
