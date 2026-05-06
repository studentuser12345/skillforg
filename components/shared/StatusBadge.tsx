import React from 'react';

type StatusType = 'pending' | 'submitted' | 'under_review' | 'evaluated' | 'active' | 'draft' | 'closed';

interface StatusBadgeProps {
  status: StatusType;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const styles: Record<StatusType, string> = {
    pending: 'bg-warning/10 text-warning border-warning/20',
    submitted: 'bg-info/10 text-info border-info/20',
    under_review: 'bg-primary/10 text-primary border-primary/20',
    evaluated: 'bg-success/10 text-success border-success/20',
    active: 'bg-success/10 text-success border-success/20',
    draft: 'bg-text-secondary/10 text-text-secondary border-text-secondary/20',
    closed: 'bg-danger/10 text-danger border-danger/20',
  };

  const labels: Record<StatusType, string> = {
    pending: 'Pending',
    submitted: 'Submitted',
    under_review: 'Under Review',
    evaluated: 'Evaluated',
    active: 'Active',
    draft: 'Draft',
    closed: 'Closed',
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}>
      {labels[status]}
    </span>
  );
};
