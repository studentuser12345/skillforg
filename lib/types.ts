export type UserRole = 'student' | 'trainer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: UserRole;
  branch: string;
  semester: string;
  usn: string;
  college: string;
  city: string;
  joinedAt: string;
}

export type AssignmentStatus = 'active' | 'draft' | 'closed';

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  description: string;
  dueDate: string;
  maxMarks: number;
  targetBranch: string[];
  targetSemester: string[];
  trainerId: string;
  status: AssignmentStatus;
  allowResubmission: boolean;
  submissionType: 'file' | 'text' | 'both';
  acceptedFiles: string[];
}

export type SubmissionStatus = 'submitted' | 'under_review' | 'evaluated';

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  submittedAt: string;
  fileUrl?: string;
  fileName?: string;
  textAnswer?: string;
  status: SubmissionStatus;
  score?: number;
  feedback?: string;
  grade?: string;
}
