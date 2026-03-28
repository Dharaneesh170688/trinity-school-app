export type UserRole = 'admin' | 'staff' | 'parent';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  studentId?: string; // For parents to link to their child
}

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  class: string;
  section: string;
  parentEmail: string;
  gender: 'Male' | 'Female';
  dob: string;
  address: string;
  phone: string;
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  designation: string;
  department: string;
  phone: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  date: string;
  status: 'Present' | 'Absent';
}

export interface Mark {
  id: string;
  studentId: string;
  subject: string;
  marks: number;
  maxMarks: number;
  examType: string; // e.g., 'Quarterly', 'Half-Yearly', 'Annual'
}

export interface ExamResult {
  studentId: string;
  examType: string;
  marks: { [subject: string]: number };
  total: number;
  percentage: number;
  grade: string;
  rank: number;
}

export interface BusLocation {
  id: string;
  route: string;
  lat: number;
  lng: number;
  lastUpdated: string;
  eta: string;
}

export interface Fee {
  id: string;
  studentId: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Pending';
  type: string; // e.g., 'Tuition', 'Transport', 'Exam'
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  role: UserRole | 'all';
}

export interface Chapter {
  id: string;
  title: string;
  status: 'Planned' | 'In Progress' | 'Completed';
  completionDate?: string;
}

export interface WorkProgress {
  id: string;
  class: string;
  subject: string;
  teacherId: string;
  chapters: Chapter[];
  totalChapters: number;
  completedChapters: number;
}
