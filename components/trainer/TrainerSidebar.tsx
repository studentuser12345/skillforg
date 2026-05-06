'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  BookOpen, 
  PlusCircle, 
  Inbox, 
  User, 
  LogOut,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export const TrainerSidebar = () => {
  const pathname = usePathname();
  const { logout } = useAuth();

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/trainer/dashboard' },
    { label: 'Assignments', icon: BookOpen, href: '/trainer/assignments' },
    { label: 'Create Assignment', icon: PlusCircle, href: '/trainer/assignments/create' },
    { label: 'Submissions', icon: Inbox, href: '/trainer/submissions' },
    { label: 'Profile', icon: User, href: '/trainer/profile' },
  ];

  return (
    <aside className="w-[240px] bg-sidebar-bg h-screen fixed left-0 top-0 flex flex-col text-sidebar-text z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="p-1.5 bg-sidebar-active/20 rounded-lg">
          <GraduationCap className="text-white" size={24} />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">SkillForge</span>
      </div>

      <nav className="flex-1 px-3 mt-6 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-sidebar-active text-white' 
                  : 'hover:bg-sidebar-active/10 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium hover:bg-danger/10 hover:text-danger transition-colors"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
};
