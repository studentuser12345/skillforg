'use client';

import React from 'react';
import { mockAssignments } from '@/lib/mock-data';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Search, Plus, MoreVertical, Users, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function TrainerAssignments() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Assignments Management</h1>
          <p className="text-text-secondary">Create, edit and manage your course tasks.</p>
        </div>
        
        <Link href="/trainer/assignments/create" className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          Create New
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockAssignments.map((assignment) => (
          <div key={assignment.id} className="card p-6 hover:shadow-lg transition-all group relative">
            <button className="absolute top-4 right-4 p-2 text-text-secondary hover:text-primary rounded-lg">
              <MoreVertical size={18} />
            </button>

            <div className="mb-4">
              <StatusBadge status={assignment.status} />
            </div>

            <h3 className="text-lg font-bold text-text-primary mb-1 group-hover:text-primary transition-colors">
              {assignment.title}
            </h3>
            <p className="text-xs font-bold text-text-secondary mb-4 uppercase tracking-widest">
              {assignment.subject}
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Users size={16} />
                <span>Target: {assignment.targetBranch.join(', ')}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Calendar size={16} />
                <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="pt-6 border-t border-card-border flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase font-black text-text-secondary tracking-widest">Submissions</p>
                <p className="text-lg font-black text-text-primary">24 / 120</p>
              </div>
              <Link 
                href={`/trainer/assignments/${assignment.id}`}
                className="text-xs font-bold text-primary hover:underline px-4 py-2 bg-primary/5 rounded-lg"
              >
                Edit Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
