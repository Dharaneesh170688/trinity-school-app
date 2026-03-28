import React, { useState, useEffect } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { ClipboardCheck, Save, Calendar as CalendarIcon, Filter, CheckCircle2, XCircle, Search, Users, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils';

const AttendanceMarking: React.FC = () => {
  const { students, addAttendance } = useSchool();
  const [selectedClass, setSelectedClass] = useState('10');
  const [selectedSection, setSelectedSection] = useState('A');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, 'Present' | 'Absent'>>({});
  const [searchTerm, setSearchTerm] = useState('');

  const classes = ['10', '11', '12'];
  const sections = ['A', 'B', 'C'];

  const filteredStudents = students.filter(s => 
    s.class === selectedClass && 
    s.section === selectedSection &&
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const newRecords: Record<string, 'Present' | 'Absent'> = {};
    filteredStudents.forEach(s => {
      newRecords[s.id] = 'Present';
    });
    setAttendanceRecords(newRecords);
  }, [selectedClass, selectedSection]);

  const handleStatusChange = (studentId: string, status: 'Present' | 'Absent') => {
    setAttendanceRecords(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSave = () => {
    const records = filteredStudents.map(s => ({
      studentId: s.id,
      date,
      status: attendanceRecords[s.id] || 'Present'
    }));
    addAttendance(records);
    alert(`Attendance for ${date} has been recorded!`);
  };

  const stats = {
    total: filteredStudents.length,
    present: Object.values(attendanceRecords).filter(v => v === 'Present').length,
    absent: Object.values(attendanceRecords).filter(v => v === 'Absent').length,
  };

  return (
    <div className="space-y-8 md:space-y-12 pb-24 font-['Outfit'] overflow-x-hidden">
      {/* Header section with Date Selection */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:text-left text-center">
        <div className="space-y-4">
           <div className="inline-flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 mx-auto md:mx-0">
              <ClipboardCheck size={14} className="text-primary-cobalt" />
              <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest leading-none">Attendance Ledger</span>
           </div>
           <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">Daily Presence</h2>
           <p className="text-xs md:text-sm font-medium text-slate-500">Marking for <span className="text-slate-900 font-black">{new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span></p>
        </div>

        <div className="w-full md:w-auto bg-white p-2 rounded-3xl shadow-soft border border-slate-100 flex items-center justify-center">
           <div className="pl-6 pr-2 py-3 mr-4 border-r border-slate-100 hidden md:block">
              <CalendarIcon size={18} className="text-slate-400" />
           </div>
           <input 
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-transparent border-none outline-none font-black text-slate-900 md:pr-6 md:pl-0 py-4 cursor-pointer text-center md:text-left min-h-[44px]"
           />
        </div>
      </section>

      {/* Class & Section Selection Chips */}
      <section className="space-y-8">
        <div className="space-y-4">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Select Academic Group</p>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x">
             {classes.map(c => (
               <button
                 key={c}
                 onClick={() => setSelectedClass(c)}
                 className={cn(
                   "flex-shrink-0 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all snap-start active-scale-98",
                   selectedClass === c 
                     ? "bg-slate-900 text-white shadow-premium" 
                     : "bg-white text-slate-400 border border-slate-100 hover:border-slate-300"
                 )}
               >
                 Class {c}
               </button>
             ))}
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Section Branch</p>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x">
             {sections.map(s => (
               <button
                 key={s}
                 onClick={() => setSelectedSection(s)}
                 className={cn(
                   "flex-shrink-0 px-10 py-4 rounded-full font-black text-[10px] uppercase tracking-widest transition-all snap-start active-scale-98 border-2",
                   selectedSection === s 
                     ? "bg-blue-50 border-primary-cobalt text-primary-cobalt shadow-soft" 
                     : "bg-white border-slate-100 text-slate-400"
                 )}
               >
                 Section {s}
               </button>
             ))}
          </div>
        </div>
      </section>

      {/* Stats and Search Overview */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-stretch">
         <div className="md:col-span-8 premium-card p-6 md:p-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <div className="flex items-center gap-4 w-full md:w-auto justify-center md:justify-start">
               <div className="p-3 md:p-4 bg-primary-cobalt text-white rounded-2xl shadow-premium shrink-0">
                  <Users size={24} className="md:w-7 md:h-7" />
               </div>
               <div>
                  <h3 className="text-lg md:text-xl font-black text-slate-900 tracking-tight leading-none mb-1 md:mb-2 text-center md:text-left">Active Roster</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center md:text-left">{stats.total} Students Enrolled</p>
               </div>
            </div>
            <div className="relative flex-1 w-full bg-ghost-white rounded-2xl border border-slate-100 focus-within:border-blue-500/20 transition-all min-h-[48px] flex items-center">
               <Search className="absolute left-4 text-slate-400" size={18} />
               <input 
                  placeholder="Quick lookup..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-transparent outline-none text-sm font-bold text-slate-900"
               />
            </div>
         </div>

         <div className="md:col-span-4 bg-slate-900 rounded-[32px] p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-blue-600 rounded-full blur-[80px] opacity-20" />
            <div className="flex items-center justify-between mb-8">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Summary</span>
               <div className="flex gap-2">
                  <div className="px-2 py-1 rounded bg-white/10 text-emerald-400 text-[10px] font-black">{stats.present} P</div>
                  <div className="px-2 py-1 rounded bg-white/10 text-rose-400 text-[10px] font-black">{stats.absent} A</div>
               </div>
            </div>
            <div className="space-y-2">
               <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${(stats.present / stats.total) * 100}%` }} />
               </div>
               <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest text-right">Market Rate: {Math.round((stats.present / stats.total) * 100)}%</p>
            </div>
         </div>
      </section>

      {/* Student List Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between px-2">
           <h4 className="text-lg font-black text-slate-900 tracking-tight">Student Details</h4>
           <button 
             onClick={() => {
                const updated = { ...attendanceRecords };
                filteredStudents.forEach(s => updated[s.id] = 'Present');
                setAttendanceRecords(updated);
             }}
             className="text-[10px] font-black text-primary-cobalt uppercase tracking-widest active-scale-98"
           >
             Mark All Present
           </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <AnimatePresence mode="popLayout">
             {filteredStudents.map((student) => (
                <motion.div
                 layout
                 key={student.id}
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="premium-card p-4 md:p-6 flex flex-col gap-5 group hover:shadow-premium transition-all duration-300"
               >
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-ghost-white border border-slate-100 flex items-center justify-center font-black text-slate-900 group-hover:bg-primary-cobalt group-hover:text-white transition-colors">
                          {student.name.charAt(0)}
                       </div>
                       <div>
                          <p className="text-sm font-black text-slate-900 leading-tight">{student.name}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5 tracking-widest">Roll: {student.rollNumber}</p>
                       </div>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => handleStatusChange(student.id, 'Present')}
                      className={cn(
                        "py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all active-scale-98 border-2 min-h-[44px]",
                        (attendanceRecords[student.id] || 'Present') === 'Present'
                          ? "bg-emerald-50 border-emerald-500 text-emerald-700 shadow-soft"
                          : "bg-white border-slate-100 text-slate-400 opacity-60 hover:opacity-100"
                      )}
                    >
                      Present
                    </button>
                    <button
                      onClick={() => handleStatusChange(student.id, 'Absent')}
                      className={cn(
                        "py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all active-scale-98 border-2 min-h-[44px]",
                        attendanceRecords[student.id] === 'Absent'
                          ? "bg-rose-50 border-rose-500 text-rose-700 shadow-soft"
                          : "bg-white border-slate-100 text-slate-400 opacity-60 hover:opacity-100"
                      )}
                    >
                      Absent
                    </button>
                 </div>
               </motion.div>
             ))}
           </AnimatePresence>
        </div>
      </section>

      {/* Final Commit Action */}
      <section className="bg-ghost-white rounded-[32px] md:rounded-[40px] p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-100">
         <div className="flex items-center gap-5 md:text-left text-center flex-col md:flex-row">
            <div className="p-4 bg-white rounded-2xl shadow-soft border border-slate-200 shrink-0">
               <ClipboardCheck className="text-primary-cobalt" size={24} />
            </div>
            <div className="max-w-xs">
               <h4 className="text-base md:text-lg font-black text-slate-900 leading-tight">Final Verification</h4>
               <p className="text-[10px] md:text-xs font-medium text-slate-500 mt-1 uppercase tracking-widest">Please ensure all entries are accurate.</p>
            </div>
         </div>
         <button 
           onClick={handleSave}
           className="w-full md:w-auto px-12 py-6 bg-slate-900 text-white rounded-[24px] shadow-premium font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-3 active-scale-98 min-h-[48px]"
         >
           Commit Roster
           <ArrowRight size={20} className="text-blue-400" />
         </button>
      </section>
    </div>
  );
};

export default AttendanceMarking;
