import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Student, Staff, Attendance, Mark, Fee, Notification, BusLocation, ExamResult, WorkProgress, Chapter } from '../types';
import { MOCK_STUDENTS, MOCK_STAFF, MOCK_FEES, MOCK_NOTIFICATIONS } from '../data/mockData';
import { v4 as uuidv4 } from 'uuid';

interface SchoolContextType {
  students: Student[];
  staff: Staff[];
  attendance: Attendance[];
  marks: Mark[];
  fees: Fee[];
  notifications: Notification[];
  busLocation: BusLocation | null;
  workProgress: WorkProgress[];
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (id: string) => void;
  addStaff: (member: Omit<Staff, 'id'>) => void;
  updateStaff: (member: Staff) => void;
  deleteStaff: (id: string) => void;
  addAttendance: (records: Omit<Attendance, 'id'>[]) => void;
  addMarks: (marks: Omit<Mark, 'id'>[]) => void;
  updateFeeStatus: (id: string, status: 'Paid' | 'Pending') => void;
  getStudentResults: (studentId: string, examType: string) => ExamResult | null;
  calculateRank: (examType: string) => void;
  updateWorkProgress: (id: string, chapters: Chapter[]) => void;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [fees, setFees] = useState<Fee[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [busLocation, setBusLocation] = useState<BusLocation | null>(null);
  const [workProgress, setWorkProgress] = useState<WorkProgress[]>([]);

  useEffect(() => {
    const loadData = (key: string, defaultData: any) => {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultData;
    };

    setStudents(loadData('trinity_students', MOCK_STUDENTS));
    setStaff(loadData('trinity_staff', MOCK_STAFF));
    setAttendance(loadData('trinity_attendance', []));
    setMarks(loadData('trinity_marks', []));
    setFees(loadData('trinity_fees', MOCK_FEES));
    setNotifications(loadData('trinity_notifications', MOCK_NOTIFICATIONS));

    // Initialize Bus Simulation
    setBusLocation({
      id: 'bus-01',
      route: 'Route A (Saravanampatti - School)',
      lat: 11.0168,
      lng: 76.9558,
      lastUpdated: new Date().toISOString(),
      eta: '15 mins'
    });

    const mockProgress: WorkProgress[] = [
      {
        id: 'wp1',
        class: '10',
        subject: 'Science',
        teacherId: 'st1',
        totalChapters: 12,
        completedChapters: 8,
        chapters: [
          { id: 'c1', title: 'Life Processes', status: 'Completed', completionDate: '2026-01-15' },
          { id: 'c2', title: 'Control and Coordination', status: 'Completed', completionDate: '2026-02-10' },
          { id: 'c3', title: 'How do Organisms Reproduce?', status: 'Completed', completionDate: '2026-03-05' },
          { id: 'c4', title: 'Heredity and Evolution', status: 'In Progress' },
          { id: 'c5', title: 'Light - Reflection and Refraction', status: 'Planned' },
        ]
      },
      {
        id: 'wp2',
        class: '10',
        subject: 'Mathematics',
        teacherId: 'st1',
        totalChapters: 15,
        completedChapters: 10,
        chapters: [
          { id: 'm1', title: 'Real Numbers', status: 'Completed', completionDate: '2026-01-10' },
          { id: 'm2', title: 'Polynomials', status: 'Completed', completionDate: '2026-01-25' },
          { id: 'm3', title: 'Quadratic Equations', status: 'Completed', completionDate: '2026-02-15' },
          { id: 'm4', title: 'Arithmetic Progressions', status: 'In Progress' },
          { id: 'm5', title: 'Triangles', status: 'Planned' },
        ]
      }
    ];
    setWorkProgress(loadData('trinity_work_progress', mockProgress));
  }, []);

  // Bus Movement Simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setBusLocation(prev => {
        if (!prev) return null;
        return {
          ...prev,
          lat: prev.lat + (Math.random() - 0.5) * 0.001,
          lng: prev.lng + (Math.random() - 0.5) * 0.001,
          lastUpdated: new Date().toISOString()
        };
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const saveData = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const addStudent = (student: Omit<Student, 'id'>) => {
    const newStudent = { ...student, id: uuidv4() };
    const updated = [...students, newStudent];
    setStudents(updated);
    saveData('trinity_students', updated);
  };

  const updateStudent = (student: Student) => {
    const updated = students.map(s => s.id === student.id ? student : s);
    setStudents(updated);
    saveData('trinity_students', updated);
  };

  const deleteStudent = (id: string) => {
    const updated = students.filter(s => s.id !== id);
    setStudents(updated);
    saveData('trinity_students', updated);
  };

  const addStaff = (member: Omit<Staff, 'id'>) => {
    const newMember = { ...member, id: uuidv4() };
    const updated = [...staff, newMember];
    setStaff(updated);
    saveData('trinity_staff', updated);
  };

  const updateStaff = (member: Staff) => {
    const updated = staff.map(s => s.id === member.id ? member : s);
    setStaff(updated);
    saveData('trinity_staff', updated);
  };

  const deleteStaff = (id: string) => {
    const updated = staff.filter(s => s.id !== id);
    setStaff(updated);
    saveData('trinity_staff', updated);
  };

  const addAttendance = (records: Omit<Attendance, 'id'>[]) => {
    const newRecords = records.map(r => ({ ...r, id: uuidv4() }));
    // Filter out existing records for the same student on the same date to prevent duplicates
    const incomingDates = new Set(records.map(r => r.date));
    const updated = [...attendance.filter(a => !incomingDates.has(a.date)), ...newRecords];
    setAttendance(updated);
    saveData('trinity_attendance', updated);
  };

  const addMarks = (newMarks: Omit<Mark, 'id'>[]) => {
    const records = newMarks.map(m => ({ ...m, id: uuidv4() }));
    // Replace if exists for student+subject+examType
    const updated = [...marks];
    records.forEach(newM => {
      const idx = updated.findIndex(m => 
        m.studentId === newM.studentId && 
        m.subject === newM.subject && 
        m.examType === newM.examType
      );
      if (idx !== -1) {
        updated[idx] = newM;
      } else {
        updated.push(newM);
      }
    });
    setMarks(updated);
    saveData('trinity_marks', updated);
  };

  const updateFeeStatus = (id: string, status: 'Paid' | 'Pending') => {
    const updated = fees.map(f => f.id === id ? { ...f, status } : f);
    setFees(updated);
    saveData('trinity_fees', updated);
  };

  const getGrade = (percentage: number) => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 75) return 'A';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C';
    return 'F';
  };

  const getStudentResults = useCallback((studentId: string, examType: string): ExamResult | null => {
    const studentMarks = marks.filter(m => m.studentId === studentId && m.examType === examType);
    if (studentMarks.length === 0) return null;

    const subjectMarks: { [key: string]: number } = {};
    let total = 0;
    let maxTotal = 0;
    studentMarks.forEach(m => {
      subjectMarks[m.subject] = m.marks;
      total += m.marks;
      maxTotal += m.maxMarks;
    });

    const percentage = maxTotal > 0 ? (total / maxTotal) * 100 : 0;
    
    // Rank calculation (simple approach for now)
    const allStudentsInClass = students.filter(s => 
      s.class === students.find(curr => curr.id === studentId)?.class
    );
    
    const studentsTotals = allStudentsInClass.map(s => {
      const sMarks = marks.filter(m => m.studentId === s.id && m.examType === examType);
      const sTotal = sMarks.reduce((acc, m) => acc + m.marks, 0);
      return { id: s.id, total: sTotal };
    }).sort((a, b) => b.total - a.total);

    const rank = studentsTotals.findIndex(s => s.id === studentId) + 1;

    return {
      studentId,
      examType,
      marks: subjectMarks,
      total,
      percentage: Number(percentage.toFixed(2)),
      grade: getGrade(percentage),
      rank
    };
  }, [marks, students]);

  const calculateRank = (examType: string) => {
    // This could be used for bulk rank processing if needed
  };

  const updateWorkProgress = (id: string, chapters: Chapter[]) => {
    const updated = workProgress.map(wp => {
      if (wp.id === id) {
        const completedCount = chapters.filter(c => c.status === 'Completed').length;
        return { ...wp, chapters, completedChapters: completedCount };
      }
      return wp;
    });
    setWorkProgress(updated);
    saveData('trinity_work_progress', updated);
  };

  return (
    <SchoolContext.Provider value={{
      students, staff, attendance, marks, fees, notifications, busLocation, workProgress,
      addStudent, updateStudent, deleteStudent,
      addStaff, updateStaff, deleteStaff,
      addAttendance, addMarks, updateFeeStatus,
      getStudentResults, calculateRank, updateWorkProgress
    }}>
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (context === undefined) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
};
