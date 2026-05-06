'use client';

import React from 'react';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { GraduationCap, CheckCircle2 } from 'lucide-react';

export default function RegisterPage() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 bg-background">
      {/* Left Panel - Brand */}
      <div className="hidden md:flex flex-col justify-center p-12 lg:p-24 bg-gradient-to-br from-sidebar-bg to-primary text-white">
        <div className="space-y-8 max-w-md">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-xl backdrop-blur-sm">
              <GraduationCap size={40} className="text-sidebar-text" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">SkillForge</h1>
          </div>
          
          <div className="space-y-2">
            <p className="text-5xl font-bold leading-tight">Join the Modern Classroom.</p>
            <p className="text-sidebar-text text-lg">
              Start your journey today and streamline your academic workflow.
            </p>
          </div>

          <div className="space-y-4 pt-8 border-t border-white/10">
            {[ 
              'Unified Assignment Hub',
              'Integrated Progress Tracking',
              'Direct Trainer Communication'
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sidebar-text">
                <CheckCircle2 size={20} className="text-success" />
                <span className="font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex items-center justify-center p-6 md:p-12 lg:p-24">
        <div className="w-full max-w-md p-8 bg-white md:shadow-2xl md:border md:border-card-border rounded-3xl">
          <RegisterForm />
        </div>
      </div>
    </main>
  );
}
