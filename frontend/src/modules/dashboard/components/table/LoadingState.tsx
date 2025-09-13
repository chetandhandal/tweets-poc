import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState = ({ message = 'Loading tweets...' }: LoadingStateProps) => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="flex items-center space-x-3 text-muted-foreground">
        <Loader2 className="h-6 w-6 animate-spin" />
        <span>{message}</span>
      </div>
    </div>
  );
};
