'use client';

import React from 'react';
import { mockUsers } from '@/lib/mock-data';
import { RoleBadge } from '@/components/shared/RoleBadge';
import { Search, Filter, Mail, Phone, Edit, Trash2, ShieldCheck } from 'lucide-react';

export default function UserManagement() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">User Directory</h1>
          <p className="text-text-secondary">Manage access and account details for all platform users.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
            <input 
              className="input-field pl-10 py-2 min-w-[300px]" 
              placeholder="Search by name, email or USN..." 
            />
          </div>
          <button className="btn-outline flex items-center gap-2">
            <Filter size={18} />
            Filter
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background border-b border-card-border">
                <th className="px-6 py-4 text-xs font-black text-text-secondary uppercase tracking-widest text-[10px]">User Details</th>
                <th className="px-6 py-4 text-xs font-black text-text-secondary uppercase tracking-widest text-[10px]">Role / Dept</th>
                <th className="px-6 py-4 text-xs font-black text-text-secondary uppercase tracking-widest text-[10px]">Contact</th>
                <th className="px-6 py-4 text-xs font-black text-text-secondary uppercase tracking-widest text-[10px]">Status</th>
                <th className="px-6 py-4 text-xs font-black text-text-secondary uppercase tracking-widest text-[10px] text-right">Options</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-card-border">
              {mockUsers.map((user) => (
                <tr key={user.id} className="hover:bg-background/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary flex items-center justify-center text-sm font-black">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-text-primary">{user.name}</p>
                        <p className="text-[10px] font-black uppercase text-text-secondary tracking-tighter">
                          {user.usn !== 'N/A' ? user.usn : 'System Staff'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1.5">
                      <RoleBadge role={user.role} />
                      <p className="text-xs font-medium text-text-secondary">{user.branch}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-text-secondary">
                        <Mail size={12} className="text-primary" />
                        {user.email}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-text-secondary">
                        <Phone size={12} className="text-primary" />
                        +91 {user.mobile}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-success"></div>
                      <span className="text-xs font-bold text-text-primary uppercase tracking-tighter">Active</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-2 text-text-secondary hover:text-primary transition-all rounded-lg hover:bg-white shadow-sm hover:shadow-md">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-text-secondary hover:text-danger transition-all rounded-lg hover:bg-white shadow-sm hover:shadow-md">
                        <Trash2 size={16} />
                      </button>
                      <button className="p-2 text-text-secondary hover:text-info transition-all rounded-lg hover:bg-white shadow-sm hover:shadow-md">
                        <ShieldCheck size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
