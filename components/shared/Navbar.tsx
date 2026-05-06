'use client';

import React from 'react';
import { useAuth } from '@/lib/auth-context';
import { LogOut, User as UserIcon, Bell } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav className="h-16 bg-white border-b border-card-border px-6 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-text-primary hidden md:block">
          SkillForge
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-background text-text-secondary relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full ring-2 ring-white"></span>
        </button>
        
        <div className="h-8 w-[1px] bg-card-border mx-2"></div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-text-primary leading-none">{user.name}</p>
            <p className="text-xs text-text-secondary capitalize mt-1">{user.role}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>
          <button 
            onClick={logout}
            className="p-2 rounded-full hover:bg-danger/10 text-text-secondary hover:text-danger transition-colors"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};
