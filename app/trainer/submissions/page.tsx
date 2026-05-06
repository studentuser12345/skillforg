'use client';

import React from 'react';
import { mockSubmissions, mockAssignments } from '@/lib/mock-data';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Search, Filter, Eye, Download } from 'lucide-react';
import Link from 'next/link';

export default function TrainerSubmissions() {
  const submissions = mockSubmissions.map(s => {
    const assignment = mockAssignments.find(a => a.id === s.assignmentId);
    return { ...s, assignmentTitle: assignment?.title };
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Student Submissions</h1>
          <p className="text-text-secondary">Review and evaluate student work in one place.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
            <input 
              className="input-field pl-10 py-2 min-w-[240px]" 
              placeholder="Search by student or USN..." 
            />
          </div>
          <button className="btn-outline flex items-center gap-2">
            <Filter size={18} />
            Filter
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background border-b border-card-border">
                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-widest">Student</th>
                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-widest">Assignment</th>
                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-widest">Submitted At</th>
                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-card-border">
              {submissions.map((sub) => (
                <tr key={sub.id} className="hover:bg-background/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-text-primary">{sub.studentName}</p>
                    <p className="text-[10px] text-text-secondary font-black uppercase tracking-widest">1MS21CS001</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-text-primary">{sub.assignmentTitle}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary whitespace-nowrap">
                    {new Date(sub.submittedAt).toLocaleDateString()} at {new Date(sub.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={sub.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-text-secondary hover:text-primary transition-colors" title="Download">
                        <Download size={18} />
                      </button>
                      <Link 
                        href={`/trainer/submissions/${sub.id}`}
                        className="p-2 text-primary hover:bg-primary/5 rounded-lg flex items-center gap-2 transition-all font-bold group"
                      >
                        <Eye size={18} className="transition-transform group-hover:scale-110" />
                        <span className="text-xs uppercase tracking-tighter">Review</span>
                      </Link>
                    </div>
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
