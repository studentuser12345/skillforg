import React from 'react';
import { UserRole } from '@/lib/types';

interface RoleBadgeProps {
  role: UserRole;
}

export const RoleBadge = ({ role }: RoleBadgeProps) => {
  const styles = {
    student: 'bg-info/10 text-info border-info/20',
    trainer: 'bg-primary/10 text-primary border-primary/20',
    admin: 'bg-purple-100 text-purple-700 border-purple-200',
  };

  return (
    <span className={`px-2 py-1 rounded text-[11px] font-semibold uppercase tracking-wider border ${styles[role]}`}>
      {role}
    </span>
  );
};
