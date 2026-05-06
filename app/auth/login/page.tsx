'use client';

import React from 'react';
import { LoginForm } from '@/components/auth/LoginForm';
import { CheckCircle, GraduationCap } from 'lucide-react';

export default function LoginPage() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 bg-background">
      {/* Left Panel - Hero Branding */}
      <div className="hidden md:flex flex-col justify-center p-12 lg:p-24 bg-gradient-to-br from-sidebar-bg to-primary text-white">
        <div className="space-y-8 max-w-md">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-xl backdrop-blur-sm">
              <GraduationCap size={40} className="text-sidebar-text" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">SkillForge</h1>
          </div>
          
          <div className="space-y-2">
            <p className="text-5xl font-bold leading-tight">Learn. Submit. Grow.</p>
            <p className="text-sidebar-text text-lg">
              Empowering students and educators with a seamless assignment management ecosystem.
            </p>
          </div>

          <div className="space-y-4 pt-8 border-t border-white/10">
            {[ 
              'Smart Assignment Tracking',
              'Real-time Evaluation Feedback',
              'Collaborative Learning Tools'
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sidebar-text">
                <CheckCircle size={20} className="text-success" />
                <span className="font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex items-center justify-center p-6 md:p-12 lg:p-24 bg-white md:bg-transparent">
        <div className="w-full max-w-md p-8 bg-white md:shadow-xl md:border md:border-card-border rounded-2xl">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
