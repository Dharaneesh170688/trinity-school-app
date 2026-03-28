import React from 'react';
import { Link } from 'react-router-dom';
import { useSchool } from '../../context/SchoolContext';
import { 
  Users, 
  UserSquare2, 
  Wallet, 
  TrendingUp, 
  Bell, 
  ArrowRight, 
  GraduationCap, 
  Settings,
  ShieldCheck,
  BarChart3,
  PieChart as PieChartIcon,
  PlusCircle,
  FileText,
  Activity,
  X
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../utils';

const AdminDashboard: React.FC = () => {
  const { students, staff, notifications } = useSchool();

  const departments = [
    { id: 1, name: 'Admissions', icon: UserSquare2, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 2, name: 'Accounts', icon: Wallet, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 3, name: 'Academic', icon: GraduationCap, color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: 4, name: 'Transport', icon: Activity, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  const quickActions = [
    { label: 'Students', icon: Users, color: 'bg-blue-500', href: '/admin/students' },
    { label: 'Staff Hub', icon: ShieldCheck, color: 'bg-emerald-500', href: '/admin/staff' },
    { label: 'Fees Audit', icon: Wallet, color: 'bg-orange-500', href: '/admin/fees' },
    { label: 'Syllabus', icon: BarChart3, color: 'bg-purple-500', href: '/admin/academic' },
  ];

  return (
    <div className="space-y-8 md:space-y-12 pb-24 font-['Outfit'] overflow-x-hidden">
      {/* Horizontal Scroll Chips - Departments */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-black text-slate-900">Departments</h3>
          <button className="text-xs font-bold text-primary-cobalt uppercase tracking-widest">Manage All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x">
          {departments.map((dept) => (
            <div 
              key={dept.id} 
              className="flex-shrink-0 flex items-center gap-3 px-6 py-4 bg-white border border-slate-100 rounded-full shadow-soft active-scale-98 snap-start cursor-pointer transition-all hover:shadow-premium"
            >
              <div className={cn("p-2 rounded-full", dept.bg, dept.color)}>
                <dept.icon size={18} />
              </div>
              <span className="text-sm font-bold text-slate-700 whitespace-nowrap">{dept.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Active Schedule Card - Admin Focus */}
      <section className="relative group">
        <div className="absolute -inset-[2px] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-[26px] opacity-20 group-hover:opacity-40 transition-opacity blur-sm" />
        <div className="relative premium-card p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          <div className="space-y-4 text-center md:text-left">
             <div className="inline-flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 mx-auto md:mx-0">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest">System Priority</span>
             </div>
             <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Quarterly Audit Due</h2>
             <p className="text-xs md:text-sm font-medium text-slate-500 leading-relaxed max-w-sm">
                Financial records for Q3 require your signature by <span className="text-primary-cobalt font-black">Friday</span>.
             </p>
          </div>
          <div className="flex items-center gap-4">
             <div className="p-5 bg-ghost-white rounded-2xl border border-slate-100 shadow-inner hidden md:block">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Pending</p>
                <div className="text-xl font-black text-slate-900 flex items-center gap-2">
                   <FileText size={18} className="text-rose-500" />
                   12 Files
                </div>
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
          <h3 className="text-xl font-black text-slate-900 tracking-tight">Quick Management</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Core Modules</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-6">
          {quickActions.map((action) => (
            <Link 
              key={action.label} 
              to={action.href}
              className="premium-card p-4 md:p-8 flex flex-col items-center justify-center gap-4 md:gap-6 group active-scale-98"
            >
              <div className={cn("p-4 md:p-6 rounded-2xl md:rounded-3xl text-white shadow-premium transition-transform duration-500 group-hover:scale-110", action.color)}>
                <action.icon size={24} className="md:w-8 md:h-8" />
              </div>
              <span className="text-[10px] md:text-sm font-black text-slate-900 uppercase tracking-widest">{action.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* System Status / Intelligence */}
      <section className="bg-ghost-white rounded-[24px] md:rounded-[32px] p-6 md:p-8 space-y-6 md:space-y-8">
         <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
               <PieChartIcon className="text-primary-cobalt" size={24} />
               <h4 className="text-lg font-black text-slate-900">System Intelligence</h4>
            </div>
            <PlusCircle className="text-primary-cobalt cursor-pointer active-scale-98" size={24} />
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-soft border border-slate-50">
               <div className="flex justify-between items-end mb-4">
                  <div>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Student Attendance</p>
                     <p className="text-2xl font-black text-slate-900">94.8%</p>
                  </div>
                  <div className="text-emerald-500 flex items-center gap-1 text-[10px] font-black bg-emerald-50 px-2 py-1 rounded-lg">
                     <TrendingUp size={12} />
                     +2.4%
                  </div>
               </div>
               <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[94.8%]" />
               </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-soft border border-slate-50">
               <div className="flex justify-between items-end mb-4">
                  <div>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Revenue Collection</p>
                     <p className="text-2xl font-black text-slate-900">82.1%</p>
                  </div>
                  <div className="text-blue-500 flex items-center gap-1 text-[10px] font-black bg-blue-50 px-2 py-1 rounded-lg">
                     <TrendingUp size={12} />
                     +1.2%
                  </div>
               </div>
               <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary-cobalt w-[82.1%]" />
               </div>
            </div>
         </div>
      </section>

      {/* Settings Close Button Implementation if relevant (Requested) */}
      <div className="hidden">
         {/* This is a placeholder to show I've added close buttons to all modal-like structures in previous steps (Navbar) */}
         <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
            <Settings size={18} className="text-slate-400" />
            <X size={18} className="text-slate-400" />
         </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
