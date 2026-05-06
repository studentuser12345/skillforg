'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  FileText, 
  Send,
  Plus,
  Trash2
} from 'lucide-react';

export default function CreateAssignment() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      router.push('/trainer/assignments');
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Create New Assignment</h1>
        <p className="text-text-secondary">Fill in the details to publish a new task for your students.</p>
      </div>

      <form onSubmit={handleSubmit} className="card p-8 space-y-8">
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">
                Assignment Title
              </label>
              <input 
                className="input-field" 
                placeholder="e.g. Operating Systems Lab 1" 
                required 
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">
                Subject / Topic
              </label>
              <input 
                className="input-field" 
                placeholder="e.g. Process Scheduling" 
                required 
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">
              Description & Instructions
            </label>
            <textarea 
              className="input-field min-h-[150px] resize-none" 
              placeholder="Provide detailed instructions for the assignment..."
              required
            ></textarea>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">
                Due Date
              </label>
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input type="date" className="input-field pl-10" required />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">
                Due Time
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input type="time" className="input-field pl-10" required />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">
                Max Marks
              </label>
              <input type="number" className="input-field" placeholder="100" required />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 pt-4">
            <div className="space-y-4">
              <label className="text-sm font-bold text-text-primary">Target Branch</label>
              <div className="grid grid-cols-2 gap-3">
                {['CS', 'IS', 'EC', 'ME'].map(branch => (
                  <label key={branch} className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded text-primary border-card-border focus:ring-primary" />
                    <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">{branch}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-text-primary">Submission Type</label>
              <div className="flex flex-col gap-3">
                {[
                  { id: 'file', label: 'File Upload Only' },
                  { id: 'text', label: 'Text Answer Only' },
                  { id: 'both', label: 'Multiple (File + Text)' }
                ].map(type => (
                  <label key={type.id} className="flex items-center gap-2 cursor-pointer group">
                    <input type="radio" name="submissionType" className="w-4 h-4 text-primary border-card-border focus:ring-primary" />
                    <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">{type.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-card-border flex items-center justify-end gap-4">
          <button type="button" onClick={() => router.back()} className="btn-outline">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="btn-primary px-8 flex items-center gap-2">
            <Send size={18} />
            {loading ? 'Publishing...' : 'Publish Assignment'}
          </button>
        </div>
      </form>
    </div>
  );
}
