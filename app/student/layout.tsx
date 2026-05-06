'use client';

import React from 'react';
import { StudentSidebar } from '@/components/student/StudentSidebar';
import { Navbar } from '@/components/shared/Navbar';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoggedIn, role, isLoading } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!isLoading) {
      if (!isLoggedIn) {
        router.push('/auth/login');
      } else if (role !== 'student') {
        router.push(`/${role}/dashboard`);
      }
    }
  }, [isLoggedIn, role, router, isLoading]);

  if (isLoading || !isLoggedIn || role !== 'student') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      <StudentSidebar />
      <div className="flex-1 ml-[240px] flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 p-6 md:p-8 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
