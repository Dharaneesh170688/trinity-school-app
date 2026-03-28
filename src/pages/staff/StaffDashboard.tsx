import React from 'react';
import { useSchool } from '../../context/SchoolContext';
import { 
  ClipboardCheck, 
  GraduationCap, 
  Users, 
  Bell, 
  ArrowRight, 
  Zap, 
  Target, 
  BookOpen, 
  PlusCircle, 
  History,
  Clock,
  MapPin,
  Calendar,
  Settings
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../utils';

const StaffDashboard: React.FC = () => {
  const { students, attendance, workProgress } = useSchool();

  const assignedClasses = [
    { id: 1, name: 'Class 10-A', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 2, name: 'Class 11-B', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 3, name: 'Class 12-A', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: 4, name: 'Grade 9-C', icon: Users, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  const quickActions = [
    { label: 'Attendance', icon: ClipboardCheck, color: 'bg-blue-500', href: '/staff/attendance' },
    { label: 'Enter Marks', icon: GraduationCap, color: 'bg-emerald-500', href: '/staff/marks' },
    { label: 'Syllabus', icon: BookOpen, color: 'bg-orange-500', href: '/staff/progress' },
    { label: 'Schedule', icon: Calendar, color: 'bg-purple-500', href: '/staff' },
  ];

  return (
    <div className="space-y-8 md:space-y-12 pb-24 font-['Outfit'] overflow-x-hidden">
      {/* Horizontal Scroll Chips - Assigned Classes */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-black text-slate-900">Assigned Classes</h3>
          <button className="text-xs font-bold text-primary-cobalt uppercase tracking-widest">Full List</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x">
          {assignedClasses.map((cls) => (
            <div 
              key={cls.id} 
              className="flex-shrink-0 flex items-center gap-3 px-6 py-4 bg-white border border-slate-100 rounded-full shadow-soft active-scale-98 snap-start cursor-pointer transition-all hover:shadow-premium"
            >
              <div className={cn("p-2 rounded-full", cls.bg, cls.color)}>
                <cls.icon size={18} />
              </div>
              <span className="text-sm font-bold text-slate-700 whitespace-nowrap">{cls.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Active Schedule Card - Current/Next Period */}
      <section className="relative group">
        <div className="absolute -inset-[2px] bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 rounded-[26px] opacity-20 group-hover:opacity-40 transition-opacity blur-sm" />
        <div className="relative premium-card p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          <div className="space-y-4 text-center md:text-left">
             <div className="inline-flex items-center gap-2 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 mx-auto md:mx-0">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">Active Session</span>
             </div>
             <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Period 4: Physics</h2>
             <div className="flex items-center justify-center md:justify-start gap-4 md:gap-6">
                <div className="flex items-center gap-2 text-slate-500">
                   <Clock size={14} className="text-primary-cobalt" />
                   <span className="text-xs md:text-sm font-bold">11:30 - 12:15</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                   <MapPin size={14} className="text-primary-cobalt" />
                   <span className="text-xs md:text-sm font-bold">Lab 2A</span>
                </div>
             </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="p-5 bg-ghost-white rounded-2xl border border-slate-100 shadow-inner hidden md:block">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Capacity</p>
                <p className="text-xl font-black text-slate-900">32/34</p>
             </div>
             <div className="p-4 bg-primary-cobalt text-white rounded-2xl shadow-premium active-scale-98 cursor-pointer">
                <ArrowRight size={24} />
             </div>
          </div>
        </div>
      </section>

      {/* Action Grid (2x2) */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-slate-900 tracking-tight">Faculty Toolkit</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Quick Operations</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-6">
          {quickActions.map((action) => (
            <div 
              key={action.label} 
              className="premium-card p-4 md:p-8 flex flex-col items-center justify-center gap-4 md:gap-6 group active-scale-98 cursor-pointer"
            >
              <div className={cn("p-4 md:p-6 rounded-2xl md:rounded-3xl text-white shadow-premium transition-transform duration-500 group-hover:scale-110", action.color)}>
                <action.icon size={24} className="md:w-8 md:h-8" />
              </div>
              <span className="text-[10px] md:text-sm font-black text-slate-900 uppercase tracking-widest">{action.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Internal Feed / Tasks */}
      <section className="bg-ghost-white rounded-[24px] md:rounded-[32px] p-6 md:p-8 space-y-6 md:space-y-8">
         <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
               <History className="text-indigo-500" size={24} />
               <h4 className="text-lg font-black text-slate-900">Log of Actions</h4>
            </div>
            <PlusCircle className="text-primary-cobalt cursor-pointer active-scale-98" size={24} />
         </div>
         <div className="space-y-4">
            {[
               { title: 'Mark Entry Confirmed', time: '2 hours ago', status: 'Success' },
               { title: 'Syllabus Audit Required', time: '4 hours ago', status: 'Alert' },
               { title: 'Staff Meeting @ 4pm', time: 'Today', status: 'Info' },
            ].map((task, idx) => (
               <div key={idx} className="bg-white p-5 rounded-2xl shadow-soft flex items-center justify-between group cursor-pointer hover:shadow-premium transition-all">
                  <div className="flex items-center gap-4">
                     <div className={cn(
                        "w-2 h-10 rounded-full",
                        task.status === 'Success' ? 'bg-emerald-500' : task.status === 'Alert' ? 'bg-orange-500' : 'bg-blue-500'
                     )} />
                     <div>
                        <p className="text-sm font-black text-slate-900">{task.title}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">{task.time}</p>
                     </div>
                  </div>
                  <Settings size={16} className="text-slate-200 group-hover:text-primary-cobalt transition-colors" />
               </div>
            ))}
         </div>
      </section>
    </div>
  );
};

export default StaffDashboard;
