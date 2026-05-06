'use client';

import React from 'react';
import { mockAssignments, mockSubmissions } from '@/lib/mock-data';
import { StatusBadge } from '@/components/shared/StatusBadge';
import Link from 'next/link';

export default function SubmissionsHistory() {
  const submissions = mockSubmissions.map(s => {
    const assignment = mockAssignments.find(a => a.id === s.assignmentId);
    return { ...s, assignmentTitle: assignment?.title, subject: assignment?.subject };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Submission History</h1>
        <p className="text-text-secondary">Track and view all your past submissions.</p>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background border-b border-card-border">
                <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Assignment</th>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Submitted On</th>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Score</th>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-card-border">
              {submissions.map((sub) => (
                <tr key={sub.id} className="hover:bg-background/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-text-primary">{sub.assignmentTitle}</p>
                    <p className="text-xs text-text-secondary">{sub.subject}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">
                    {new Date(sub.submittedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={sub.status} />
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-text-primary">
                    {sub.score !== undefined ? `${sub.score}/50` : '--'}
                  </td>
                  <td className="px-6 py-4">
                    <Link 
                      href={`/student/assignments/${sub.assignmentId}`}
                      className="text-xs font-bold text-primary hover:underline"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
