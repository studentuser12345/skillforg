'use client';

import React from 'react';
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  Star,
  ArrowRight
} from 'lucide-react';
import { StatsCard } from '@/components/admin/StatsCard';
import { mockAssignments, mockSubmissions } from '@/lib/mock-data';
import { StatusBadge } from '@/components/shared/StatusBadge';
import Link from 'next/link';

export default function StudentDashboard() {
  const stats = [
    { title: 'Total Assignments', value: mockAssignments.length, icon: FileText, color: 'primary' },
    { title: 'Submitted', value: mockSubmissions.length, icon: CheckCircle, color: 'success' },
    { title: 'Pending', value: mockAssignments.length - mockSubmissions.length, icon: Clock, color: 'warning' },
    { title: 'Average Score', value: '88%', icon: Star, color: 'purple-500' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Student Dashboard</h1>
        <p className="text-text-secondary">Welcome back! Here's an overview of your progress.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.1} />
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-primary">Recent Assignments</h2>
            <Link href="/student/assignments" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {mockAssignments.slice(0, 4).map((assignment) => {
              const submission = mockSubmissions.find(s => s.assignmentId === assignment.id);
              return (
                <div key={assignment.id} className="card p-5 group hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <StatusBadge status={submission ? submission.status : 'pending'} />
                    <span className="text-[11px] font-bold text-text-secondary uppercase">
                      Due {new Date(assignment.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="font-bold text-text-primary mb-1 group-hover:text-primary transition-colors">
                    {assignment.title}
                  </h3>
                  <p className="text-xs text-text-secondary mb-3">{assignment.subject}</p>
                  <p className="text-sm text-text-secondary line-clamp-2 mb-4">
                    {assignment.description}
                  </p>
                  <div className="pt-4 border-t border-card-border flex items-center justify-between">
                    <span className="text-xs font-semibold text-text-primary">
                      {assignment.maxMarks} Marks
                    </span>
                    <Link 
                      href={`/student/assignments/${assignment.id}`}
                      className="text-xs font-bold text-primary hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>


      </div>
    </div>
  );
}
