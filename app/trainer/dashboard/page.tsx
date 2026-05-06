'use client';

import React from 'react';
import { 
  BookOpen, 
  Inbox, 
  Clock, 
  Users,
  PlusCircle,
  Eye,
  ArrowRight
} from 'lucide-react';
import { StatsCard } from '@/components/admin/StatsCard';
import { mockAssignments, mockSubmissions } from '@/lib/mock-data';
import { StatusBadge } from '@/components/shared/StatusBadge';
import Link from 'next/link';

export default function TrainerDashboard() {
  const stats = [
    { title: 'Total Assignments', value: mockAssignments.length, icon: BookOpen, color: 'primary' },
    { title: 'Submissions', value: mockSubmissions.length, icon: Inbox, color: 'success' },
    { title: 'Pending Review', value: mockSubmissions.filter(s => s.status === 'submitted').length, icon: Clock, color: 'warning' },
    { title: 'Students Enrolled', value: '124', icon: Users, color: 'info' },
  ];

  const recentSubmissions = mockSubmissions.slice(0, 5).map(s => {
    const assignment = mockAssignments.find(a => a.id === s.assignmentId);
    return { ...s, assignmentTitle: assignment?.title };
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Trainer Dashboard</h1>
          <p className="text-text-secondary">Track student performance and manage your coursework.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Link href="/trainer/assignments/create" className="btn-primary flex items-center gap-2">
            <PlusCircle size={18} />
            Create Assignment
          </Link>
          <Link href="/trainer/submissions" className="btn-outline">
            Review All
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.1} />
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-primary">Recent Submissions</h2>
            <Link href="/trainer/submissions" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="card overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-background border-b border-card-border">
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Student</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Assignment</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border">
                {recentSubmissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-background/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-text-primary">{sub.studentName}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-secondary">
                      {sub.assignmentTitle}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={sub.status} />
                    </td>
                    <td className="px-6 py-4">
                      <Link 
                        href={`/trainer/submissions/${sub.id}`}
                        className="p-2 text-primary hover:bg-primary/10 rounded-lg inline-flex items-center gap-2 transition-all"
                      >
                        <Eye size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">Evaluate</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-text-primary">Assignment Activity</h2>
          <div className="card p-6 h-[400px] flex flex-col justify-end">
            <div className="flex-1 flex items-end gap-2 px-2">
              {[40, 65, 30, 85, 45, 90, 55].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className="w-full bg-primary/20 rounded-t-md relative group cursor-pointer" 
                    style={{ height: `${height}%` }}
                  >
                    <div className="h-full bg-primary rounded-t-md transition-all group-hover:bg-primary-hover"></div>
                  </div>
                  <span className="text-[10px] font-bold text-text-secondary uppercase">Day {i+1}</span>
                </div>
              ))}
            </div>
            <div className="pt-6 mt-6 border-t border-card-border">
              <p className="text-sm font-bold text-text-primary">Submission Volume</p>
              <p className="text-xs text-text-secondary">Average 58 submissions / day</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
