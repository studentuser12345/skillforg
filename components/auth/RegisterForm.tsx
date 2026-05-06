'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Building, 
  MapPin, 
  Phone, 
  Mail, 
  User as UserIcon,
  ShieldCheck,
  Eye,
  EyeOff,
  GraduationCap
} from 'lucide-react';

export const RegisterForm = () => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/auth/login');
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center md:text-left">
        <h1 className="text-3xl font-bold tracking-tight text-text-primary">Create Your Account</h1>
        <p className="text-text-secondary">Join the SkillForge academic network today.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">First Name</label>
            <input className="input-field" placeholder="John" required />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Last Name</label>
            <input className="input-field" placeholder="Doe" required />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Branch</label>
            <select className="input-field appearance-none bg-white">
              <option>Computer Science</option>
              <option>Electronics</option>
              <option>Information Science</option>
              <option>Mechanical</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Semester</label>
            <select className="input-field appearance-none bg-white">
              {[1,2,3,4,5,6,7,8].map(s => <option key={s}>{s}th Semester</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">College Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
            <input type="email" className="input-field pl-10" placeholder="j.doe@msrit.edu" required />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Password</label>
            <div className="relative">
              <input type={showPassword ? 'text' : 'password'} className="input-field" placeholder="••••••••" required />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Confirm</label>
            <input type="password" className="input-field" placeholder="••••••••" required />
          </div>
        </div>

        <button type="submit" className="btn-primary w-full py-4 text-base font-bold flex items-center justify-center gap-2 mt-4">
          <ShieldCheck size={20} />
          Create Account
        </button>
      </form>

      <p className="text-center text-sm text-text-secondary">
        Already part of SkillForge?{' '}
        <button 
          onClick={() => router.push('/auth/login')}
          className="text-primary font-semibold hover:underline"
        >
          Sign in
        </button>
      </p>
    </div>
  );
};
