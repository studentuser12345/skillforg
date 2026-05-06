'use client';

import React, { useState } from 'react';
import { mockAssignments, mockSubmissions } from '@/lib/mock-data';
import { Search, Filter, Clock } from 'lucide-react';
import { StatusBadge } from '@/components/shared/StatusBadge';
import Link from 'next/link';

export default function StudentAssignments() {
  const [filter, setFilter] = useState<'all' | 'pending' | 'submitted' | 'evaluated'>('all');

  const filteredAssignments = mockAssignments.filter(a => {
    const sub = mockSubmissions.find(s => s.assignmentId === a.id);
    if (filter === 'all') return true;
    if (filter === 'pending') return !sub;
    if (filter === 'submitted') return sub && sub.status === 'submitted';
    if (filter === 'evaluated') return sub && sub.status === 'evaluated';
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Course Assignments</h1>
          <p className="text-text-secondary">View and manage your upcoming and past tasks.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
            <input 
              className="input-field pl-10 py-2 min-w-[240px]" 
              placeholder="Search assignments..." 
            />
          </div>
          <button className="btn-outline flex items-center gap-2">
            <Filter size={18} />
            Filter
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 border-b border-card-border overflow-x-auto">
        {['all', 'pending', 'submitted', 'evaluated'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab as any)}
            className={`px-4 py-3 text-sm font-bold capitalize transition-all border-b-2 -mb-[1px] ${
              filter === tab 
                ? 'border-primary text-primary' 
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssignments.map((assignment) => {
          const submission = mockSubmissions.find(s => s.assignmentId === assignment.id);
          return (
            <div key={assignment.id} className="card p-6 flex flex-col h-full hover:shadow-lg transition-all group">
              <div className="flex items-start justify-between mb-4">
                <StatusBadge status={submission ? submission.status : 'pending'} />
                <div className="flex items-center gap-1.5 text-[11px] font-black text-text-secondary uppercase">
                  <Clock size={12} />
                  {new Date(assignment.dueDate).toLocaleDateString()}
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-text-primary mb-1 group-hover:text-primary transition-colors">
                {assignment.title}
              </h3>
              <p className="text-xs font-bold text-text-secondary mb-4 uppercase tracking-widest">
                {assignment.subject}
              </p>
              <p className="text-sm text-text-secondary line-clamp-3 mb-6 flex-grow">
                {assignment.description}
              </p>

              <div className="pt-6 border-t border-card-border flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-black text-text-secondary tracking-widest">Max Score</p>
                  <p className="text-lg font-black text-text-primary">{assignment.maxMarks}</p>
                </div>
                <Link 
                  href={`/student/assignments/${assignment.id}`}
                  className="btn-primary py-2 px-6"
                >
                  {submission ? 'View Feedback' : 'Start Task'}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
