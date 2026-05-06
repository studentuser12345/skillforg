'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { mockSubmissions, mockUsers, mockAssignments } from '@/lib/mock-data';
import { 
  ArrowLeft, 
  Download, 
  FileText, 
  User as UserIcon, 
  Send,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { StatusBadge } from '@/components/shared/StatusBadge';

export default function EvaluateSubmission() {
  const { id } = useParams();
  const router = useRouter();
  const submission = mockSubmissions.find(s => s.id === id);
  const assignment = mockAssignments.find(a => a.id === submission?.assignmentId);
  const student = mockUsers.find(u => u.id === submission?.studentId);

  const [score, setScore] = useState(submission?.score || 0);
  const [feedback, setFeedback] = useState(submission?.feedback || '');
  const [loading, setLoading] = useState(false);

  if (!submission) return <div>Submission not found</div>;

  const getGrade = (s: number) => {
    const p = (s / (assignment?.maxMarks || 100)) * 100;
    if (p >= 90) return 'A+';
    if (p >= 80) return 'A';
    if (p >= 70) return 'B';
    if (p >= 60) return 'C';
    return 'D';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/trainer/submissions');
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-primary transition-colors mb-4"
      >
        <ArrowLeft size={16} /> Back to Submissions
      </button>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="card p-8">
            <div className="flex flex-wrap items-center justify-between mb-8 pb-8 border-b border-card-border gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black">
                  {student?.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h1 className="text-xl font-bold text-text-primary">{student?.name}</h1>
                  <p className="text-xs text-text-secondary font-medium">{student?.usn} • {student?.branch}</p>
                </div>
              </div>
              <StatusBadge status={submission.status} />
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-text-primary uppercase tracking-widest">Submitted Files</h3>
                <div className="p-6 bg-background rounded-xl border border-card-border flex items-center justify-between group hover:border-primary/30 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-lg shadow-sm">
                      <FileText size={24} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text-primary">{submission.fileName || 'submission_file.pdf'}</p>
                      <p className="text-xs text-text-secondary">Submitted on {new Date(submission.submittedAt).toLocaleString()}</p>
                    </div>
                  </div>
                  <button className="p-3 rounded-xl bg-white border border-card-border text-text-secondary hover:text-primary hover:border-primary transition-all">
                    <Download size={20} />
                  </button>
                </div>
              </div>

              {submission.textAnswer && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-text-primary uppercase tracking-widest">Text Response</h3>
                  <div className="p-6 bg-sidebar-bg text-sidebar-text rounded-xl font-mono text-sm leading-relaxed whitespace-pre-wrap">
                    {submission.textAnswer}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="card p-8 sticky top-24 space-y-8">
            <h2 className="text-xl font-bold text-text-primary">Evaluation Panel</h2>
            
            <div className="space-y-6">
              <div className="text-center space-y-4 p-6 bg-background rounded-2xl border border-card-border">
                <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Assignment Score</p>
                <div className="flex items-center justify-center gap-4">
                  <input 
                    type="number"
                    value={score}
                    onChange={(e) => setScore(Number(e.target.value))}
                    max={assignment?.maxMarks}
                    className="w-24 text-4xl font-black text-center bg-transparent border-b-2 border-primary focus:outline-none transition-all"
                  />
                  <span className="text-2xl font-bold text-text-secondary">/ {assignment?.maxMarks}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs font-bold text-text-secondary">Calculated Grade:</span>
                  <span className="px-2 py-0.5 bg-primary text-white text-[10px] font-black rounded uppercase">
                    {getGrade(score)}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">Feedback for Student</label>
                <textarea 
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="input-field min-h-[180px] resize-none"
                  placeholder="Provide detailed feedback on the student's work..."
                  required
                ></textarea>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Quick Criteria</p>
                {[
                  'Code Quality / Presentation',
                  'Correctness of Logic',
                  'Timely Submission',
                  'Following Instructions'
                ].map((crit, idx) => (
                  <label key={idx} className="flex items-center gap-3 p-3 rounded-lg border border-card-border hover:bg-background cursor-pointer transition-all">
                    <input type="checkbox" className="w-4 h-4 rounded text-primary border-card-border focus:ring-primary" />
                    <span className="text-xs font-medium text-text-primary">{crit}</span>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-base font-bold flex items-center justify-center gap-2">
              <Send size={20} />
              {loading ? 'Submitting...' : 'Complete Evaluation'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
