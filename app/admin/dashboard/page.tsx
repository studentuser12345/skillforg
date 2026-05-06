'use client';

import React from 'react';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  Activity,
  UserPlus,
  ArrowUpRight,
  TrendingUp
} from 'lucide-react';
import { StatsCard } from '@/components/admin/StatsCard';

export default function AdminDashboard() {
  const stats = [
    { title: 'Total Registered', value: '1,284', icon: Users, color: 'primary' },
    { title: 'Active Students', value: '1,150', icon: GraduationCap, color: 'success' },
    { title: 'Total Trainers', value: '134', icon: Activity, color: 'purple-500' },
    { title: 'Assignments Created', value: '342', icon: BookOpen, color: 'info' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">System Overview</h1>
          <p className="text-text-secondary">Global metrics and management control for SkillForge.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="btn-outline flex items-center gap-2">
            <TrendingUp size={18} />
            Generate Report
          </button>
          <button className="btn-primary flex items-center gap-2">
            <UserPlus size={18} />
            Add User
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.1} />
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="card p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-primary">User Distribution</h2>
            <ArrowUpRight size={20} className="text-text-secondary" />
          </div>
          
          <div className="h-[300px] flex items-center justify-center relative">
            {/* Visual representation of a Pie Chart using SVG circles */}
            <svg viewBox="0 0 100 100" className="w-64 h-64 -rotate-90">
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#4F46E5" strokeWidth="20" strokeDasharray="200 251.2" />
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#10B981" strokeWidth="20" strokeDasharray="51.2 251.2" strokeDashoffset="-200" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-3xl font-black text-text-primary">1.2K</p>
              <p className="text-xs font-bold text-text-secondary uppercase">Total</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span className="text-sm font-bold text-text-primary">Students (84%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-success"></div>
              <span className="text-sm font-bold text-text-primary">Trainers (16%)</span>
            </div>
          </div>
        </div>

        <div className="card p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-primary">Platform Growth</h2>
            <div className="px-3 py-1 bg-success/10 text-success text-xs font-bold rounded-full border border-success/20">
              +12.4% this month
            </div>
          </div>
          
          <div className="h-[300px] flex items-end gap-3 pb-4">
            {[45, 30, 60, 40, 80, 55, 95, 70, 85, 65, 90, 75].map((h, i) => (
              <div key={i} className="flex-1 bg-primary/10 rounded-t-sm relative group cursor-pointer h-full flex flex-col justify-end">
                <div 
                  className="bg-primary rounded-t-sm transition-all group-hover:bg-primary-hover w-full shadow-lg shadow-primary/20" 
                  style={{ height: `${h}%` }}
                ></div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-between text-[10px] font-bold text-text-secondary uppercase tracking-widest px-2">
            <span>Jan</span>
            <span>Jun</span>
            <span>Dec</span>
          </div>
        </div>
      </div>

      <div className="card p-8">
        <h2 className="text-xl font-bold text-text-primary mb-6">Recent System Activity</h2>
        <div className="space-y-6">
          {[
            { user: 'Dr. Vikram Mehra', action: 'published a new assignment', time: '2 hours ago', icon: BookOpen, color: 'primary' },
            { user: 'Aryan Sharma', action: 'joined as a new student', time: '5 hours ago', icon: Users, color: 'success' },
            { user: 'Admin', action: 'updated system security policies', time: 'Yesterday', icon: Activity, color: 'info' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 group">
              <div className={`w-10 h-10 rounded-xl bg-${item.color}/10 text-${item.color} flex items-center justify-center transition-all group-hover:scale-110`}>
                <item.icon size={20} />
              </div>
              <div className="flex-1 border-b border-card-border pb-4 group-last:border-0">
                <p className="text-sm text-text-primary">
                  <span className="font-bold">{item.user}</span> {item.action}
                </p>
                <p className="text-xs text-text-secondary mt-1 font-medium">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
