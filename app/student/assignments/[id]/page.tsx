'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { mockAssignments, mockSubmissions, mockUsers } from '@/lib/mock-data';
import { 
  Calendar, 
  User as UserIcon, 
  BookOpen, 
  Clock, 
  CheckCircle2,
  ArrowLeft,
  FileText,
  MessageSquare
} from 'lucide-react';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { FileUploadZone } from '@/components/student/FileUploadZone';

export default function AssignmentDetails() {
  const { id } = useParams();
  const router = useRouter();
  const assignment = mockAssignments.find(a => a.id === id);
  const submission = mockSubmissions.find(s => s.assignmentId === id);
  const trainer = mockUsers.find(u => u.id === assignment?.trainerId);

  if (!assignment) return <div>Assignment not found</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-primary transition-colors mb-4"
      >
        <ArrowLeft size={16} /> Back to Assignments
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <StatusBadge status={submission ? submission.status : assignment.status} />
              <div className="flex items-center gap-6 text-xs font-bold text-text-secondary uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <Calendar size={14} />
                  Due {new Date(assignment.dueDate).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} />
                  {assignment.maxMarks} Max Marks
                </div>
              </div>
            </div>

            <h1 className="text-3xl font-bold text-text-primary mb-2">{assignment.title}</h1>
            <div className="flex items-center gap-3 text-sm text-text-secondary mb-8">
              <span className="bg-primary/5 text-primary px-3 py-1 rounded-full font-bold">
                {assignment.subject}
              </span>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <UserIcon size={14} />
                {trainer?.name}
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-bold text-text-primary flex items-center gap-2">
                  <BookOpen size={18} className="text-primary" />
                  Description
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {assignment.description}
                </p>
              </div>

              <div className="bg-background rounded-xl p-5 border border-card-border">
                <h4 className="font-bold text-sm text-text-primary mb-2 uppercase tracking-tight">Instructions</h4>
                <ul className="space-y-2 text-sm text-text-secondary list-disc list-inside">
                  <li>Ensure all source code is well-commented.</li>
                  <li>Submit your files in a single .zip or .pdf format.</li>
                  <li>Late submissions will attract a 10% penalty per day.</li>
                  <li>Avoid plagiarism; all submissions will be scanned.</li>
                </ul>
              </div>
            </div>
          </div>

          {submission?.feedback && (
            <div className="card p-8 border-success/30 bg-success/5">
              <h3 className="font-bold text-text-primary flex items-center gap-2 mb-4">
                <MessageSquare size={18} className="text-success" />
                Trainer Feedback
              </h3>
              <div className="space-y-4">
                <div className="p-4 bg-white rounded-lg border border-success/10 text-sm text-text-secondary italic">
                  &quot;{submission.feedback}&quot;
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-success/10">
                  <p className="text-sm font-bold text-text-primary">Graded by {trainer?.name}</p>
                  <p className="text-2xl font-black text-success">{submission.score}/{assignment.maxMarks}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="card p-6 sticky top-24">
            <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">
              <FileText size={18} className="text-primary" />
              Your Submission
            </h3>

            {submission ? (
              <div className="space-y-4">
                <div className="p-4 bg-background rounded-xl border border-card-border text-center">
                  <CheckCircle2 size={32} className="mx-auto text-success mb-2" />
                  <p className="text-sm font-bold text-text-primary">Assignment Submitted</p>
                  <p className="text-xs text-text-secondary mt-1">
                    On {new Date(submission.submittedAt).toLocaleString()}
                  </p>
                </div>
                
                {submission.status !== 'evaluated' && (
                  <button className="btn-outline w-full font-bold">
                    Edit Submission
                  </button>
                )}
                
                {submission.status === 'evaluated' && (
                  <div className="p-4 bg-success text-white rounded-xl text-center">
                    <p className="text-xs font-bold uppercase tracking-widest opacity-80">Final Score</p>
                    <p className="text-4xl font-black">{submission.score}</p>
                    <p className="text-sm font-bold opacity-80 mt-1">Grade: {submission.grade}</p>
                  </div>
                )}
              </div>
            ) : (
              <form className="space-y-6">
                <FileUploadZone onFileSelect={() => {}} />
                
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">
                    Comments (Please mention the file size here)
                  </label>
                  <textarea 
                    className="input-field min-h-[100px] resize-none"
                    placeholder="Add a note to your trainer (e.g., File size is 2MB)..."
                  ></textarea>
                </div>

                <button className="btn-primary w-full py-3 font-bold">
                  Submit Assignment
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
