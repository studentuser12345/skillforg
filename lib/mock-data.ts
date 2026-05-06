import { User, Assignment, Submission } from './types';

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: '1234',
    email: 'password123',
    mobile: '9876543210',
    role: 'student',
    branch: 'Computer Science',
    semester: '6th',
    usn: '1MS21CS001',
    college: 'MSRIT',
    city: 'Bangalore',
    joinedAt: '2023-01-15',
  },
  {
    id: 'u2',
    name: 'abcd',
    email: 'password123',
    mobile: '9887766554',
    role: 'trainer',
    branch: 'Computer Science',
    semester: 'N/A',
    usn: 'T-101',
    college: 'MSRIT',
    city: 'Bangalore',
    joinedAt: '2022-06-10',
  },
  {
    id: 'u3',
    name: 'Admin User',
    email: 'admin@skillforge.com',
    mobile: '9998887776',
    role: 'admin',
    branch: 'Administration',
    semester: 'N/A',
    usn: 'A-001',
    college: 'MSRIT',
    city: 'Bangalore',
    joinedAt: '2022-01-01',
  }
];

export const mockAssignments: Assignment[] = [
  {
    id: 'a1',
    title: 'qwer',
    subject: 'Operating Systems',
    description: 'abcd',
    dueDate: '2024-04-10T23:59:59',
    maxMarks: 50,
    targetBranch: ['Computer Science', 'Information Science'],
    targetSemester: ['6th'],
    trainerId: 'u2',
    status: 'active',
    allowResubmission: true,
    submissionType: 'both',
    acceptedFiles: ['.pdf', '.cpp', '.zip'],
  },
  {
    id: 'a2',
    title: 'qwer',
    subject: 'DBMS',
    description: 'abcd',
    dueDate: '2024-03-25T23:59:59',
    maxMarks: 30,
    targetBranch: ['Computer Science'],
    targetSemester: ['4th', '6th'],
    trainerId: 'u2',
    status: 'active',
    allowResubmission: false,
    submissionType: 'file',
    acceptedFiles: ['.sql', '.pdf'],
  }
];

export const mockSubmissions: Submission[] = [
  {
    id: 's1',
    assignmentId: 'a1',
    studentId: 'u1',
    studentName: '1234',
    submittedAt: '2024-03-12T14:30:00',
    fileName: 'Aryan_OS_Assignment.zip',
    status: 'evaluated',
    score: 45,
    feedback: 'Excellent implementation of RR scheduling. Code quality is great.',
    grade: 'A',
  }
];
