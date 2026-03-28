import { User, Student, Staff, Fee, Notification } from '../types';

export const MOCK_USERS: User[] = [
  { id: '1', email: 'admin@school.com', role: 'admin', name: 'Admin User' },
  { id: '2', email: 'staff@school.com', role: 'staff', name: 'John Doe' },
  { id: '3', email: 'parent@school.com', role: 'parent', name: 'Robert Smith', studentId: 's1' },
];

export const MOCK_STUDENTS: Student[] = [
  {
    id: 's1',
    name: 'Alice Smith',
    rollNumber: '101',
    class: '10',
    section: 'A',
    parentEmail: 'parent@school.com',
    gender: 'Female',
    dob: '2010-05-15',
    address: '123 Main St, Coimbatore',
    phone: '9876543210',
  },
  {
    id: 's2',
    name: 'Bob Johnson',
    rollNumber: '102',
    class: '10',
    section: 'A',
    parentEmail: 'bob.parent@example.com',
    gender: 'Male',
    dob: '2010-08-20',
    address: '456 Oak Ave, Coimbatore',
    phone: '9876543211',
  },
];

export const MOCK_STAFF: Staff[] = [
  {
    id: 'st1',
    name: 'John Doe',
    email: 'staff@school.com',
    designation: 'Class Teacher',
    department: 'Science',
    phone: '9876543212',
  },
];

export const MOCK_FEES: Fee[] = [
  { id: 'f1', studentId: 's1', amount: 15000, dueDate: '2026-04-01', status: 'Pending', type: 'Tuition' },
  { id: 'f2', studentId: 's1', amount: 2000, dueDate: '2026-04-01', status: 'Paid', type: 'Transport' },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: 'School Reopening',
    message: 'School will reopen on June 1st after summer vacation.',
    date: '2026-03-20',
    role: 'all',
  },
  {
    id: 'n2',
    title: 'Fees Due',
    message: 'Please pay the tuition fees before April 1st.',
    date: '2026-03-25',
    role: 'parent',
  },
];
