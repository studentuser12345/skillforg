import React from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  message: string;
}

export const EmptyState = ({ title, message }: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border-2 border-dashed border-card-border bg-white">
      <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mb-4">
        <Inbox size={32} className="text-text-secondary" />
      </div>
      <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
      <p className="text-sm text-text-secondary mt-1 max-w-xs">{message}</p>
    </div>
  );
};
