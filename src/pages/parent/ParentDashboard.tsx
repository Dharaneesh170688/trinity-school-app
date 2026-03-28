import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { 
  ClipboardCheck, 
  GraduationCap, 
  Wallet, 
  Bus, 
  Bell, 
  ArrowRight, 
  User, 
  MapPin, 
  BookOpen, 
  ChevronRight, 
  TrendingUp,
  FlaskConical,
  Palette,
  Calculator,
  Calendar,
  MessageCircle,
  Trophy,
  FileText,
  Sparkles,
  Zap,
  Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils';

const ParentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { students } = useSchool();
  const child = students.find(s => s.id === user?.studentId);

  const subjects = [
    { id: 1, name: 'Advanced Math', icon: Calculator, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 2, name: 'Bio-Science', icon: FlaskConical, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 3, name: 'Creative Arts', icon: Palette, color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: 4, name: 'World History', icon: BookOpen, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  const quickActions = [
    { label: 'Attendance', icon: ClipboardCheck, color: 'text-blue-600', bg: 'bg-blue-50', href: '/parent/attendance' },
    { label: 'Grades', icon: GraduationCap, color: 'text-emerald-600', bg: 'bg-emerald-50', href: '/parent/marks' },
    { label: 'Reports', icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50', href: '/parent/report' },
    { label: 'Bus Hub', icon: MapPin, color: 'text-rose-600', bg: 'bg-rose-50', href: '/parent/bus' },
  ];

  return (
    <div className="space-y-8 md:space-y-12 pb-24 font-['Outfit'] overflow-x-hidden">
      {/* Child Profile Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-8 md:text-left text-center">
        <div className="flex flex-col md:flex-row items-center gap-6">
           <div className="w-20 h-20 rounded-[32px] bg-gradient-to-tr from-primary-cobalt to-indigo-400 p-1 shrink-0">
              <div className="w-full h-full rounded-[28px] bg-white p-1">
                 <div className="w-full h-full rounded-[24px] bg-slate-100 flex items-center justify-center text-3xl font-black text-primary-cobalt">
                    {child?.name.charAt(0)}
                 </div>
              </div>
           </div>
           <div className="space-y-1">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-none">{child?.name}</h2>
              <div className="flex items-center justify-center md:justify-start gap-2">
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Class {child?.class}</span>
                 <div className="w-1 h-1 rounded-full bg-slate-300" />
                 <span className="text-[10px] font-black text-primary-emerald uppercase tracking-widest leading-none">Active Enrollment</span>
              </div>
           </div>
        </div>
        
        <div className="flex items-center justify-center gap-4 bg-white p-2 rounded-[24px] shadow-soft border border-slate-100">
           <button className="px-6 py-3 rounded-2xl bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest active-scale-95 transition-all min-h-[44px]">
              Switch Ward
           </button>
           <button className="p-3 rounded-2xl bg-ghost-white text-slate-400 hover:text-primary-cobalt transition-colors min-h-[44px] min-w-[44px]">
              <Bell size={20} />
           </button>
        </div>
      </section>

      {/* Curriculum Chips */}
      <section>
        <div className="flex items-center justify-between mb-8 px-1">
          <div className="flex items-center gap-3">
             <div className="p-2 rounded-xl bg-blue-50 text-primary-cobalt">
                <Target size={18} />
             </div>
             <h3 className="text-xl font-black text-slate-900 tracking-tight">Active Curricula</h3>
          </div>
          <button className="text-[10px] font-black text-primary-cobalt uppercase tracking-widest hover:underline">Full Syllabus</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x">
          {subjects.map((subject) => (
            <motion.div 
              key={subject.id} 
              whileHover={{ y: -4 }}
              className="flex-shrink-0 flex items-center gap-4 px-8 py-5 bg-white border border-slate-50 rounded-[28px] shadow-soft active-scale-98 snap-start cursor-pointer transition-all hover:shadow-premium"
            >
              <div className={cn("p-3 rounded-2xl shadow-sm", subject.bg, subject.color)}>
                <subject.icon size={20} />
              </div>
              <div className="flex flex-col">
                 <span className="text-sm font-black text-slate-900 whitespace-nowrap">{subject.name}</span>
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Unit 4 Active</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hero Performance Card */}
      <section className="relative group">
        <div className="absolute -inset-[1px] bg-gradient-to-r from-primary-cobalt via-indigo-500 to-purple-500 rounded-[32px] md:rounded-[48px] opacity-10 blur-sm group-hover:opacity-25 transition-opacity duration-700" />
        <div className="relative premium-card p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-10 md:gap-12 bg-white/80 backdrop-blur-xl border-white/40">
           <div className="space-y-6 flex-1 text-center md:text-left flex flex-col items-center md:items-start">
              <div className="inline-flex items-center gap-3 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100">
                 <Zap className="w-3 h-3 text-primary-emerald animate-pulse" />
                 <span className="text-[10px] font-black text-primary-emerald uppercase tracking-[0.2em] leading-none">Learning Momentum</span>
              </div>
              <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tighter leading-tight">
                 Academic Index <br className="hidden md:block" /> 
                 <span className="text-primary-cobalt">Optimization</span>
              </h2>
              <p className="text-sm md:text-base font-medium text-slate-500 leading-relaxed max-w-md">
                 Achieving <span className="font-black text-slate-900">92% velocity</span> in Science. Performance spike registered in laboratory modules.
              </p>
              <div className="flex items-center justify-center md:justify-start gap-6 md:gap-8 pt-4 w-full">
                 <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Attendance</p>
                    <p className="text-lg md:text-xl font-black text-slate-900">98.4%</p>
                 </div>
                 <div className="w-px h-8 bg-slate-100" />
                 <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Behavior</p>
                    <p className="text-lg md:text-xl font-black text-primary-emerald">Excellent</p>
                 </div>
              </div>
           </div>
           
           <div className="flex flex-col items-center gap-6 md:gap-8">
              <div className="relative w-40 h-40 md:w-48 md:h-48 flex items-center justify-center">
                 <svg className="w-full h-full -rotate-90 drop-shadow-2xl">
                    <circle cx="80" cy="80" r="70" className="md:cx-[96] md:cy-[96] md:r-[80]" fill="none" stroke="#F8FAFC" strokeWidth="10" />
                    <circle 
                       cx="96" cy="96" r="80" fill="none" stroke="url(#card-gradient)" strokeWidth="12" 
                       strokeDasharray="502" strokeDashoffset="45" strokeLinecap="round" 
                       className="transition-all duration-1000 hidden md:block"
                    />
                    <circle 
                       cx="80" cy="80" r="70" fill="none" stroke="url(#card-gradient-mobile)" strokeWidth="10" 
                       strokeDasharray="440" strokeDashoffset="40" strokeLinecap="round" 
                       className="transition-all duration-1000 md:hidden"
                    />
                    <defs>
                       <linearGradient id="card-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#2563EB" />
                          <stop offset="100%" stopColor="#10B981" />
                       </linearGradient>
                       <linearGradient id="card-gradient-mobile" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#2563EB" />
                          <stop offset="100%" stopColor="#10B981" />
                       </linearGradient>
                    </defs>
                 </svg>
                 <div className="absolute flex flex-col items-center">
                    <span className="text-3xl md:text-4xl font-black text-slate-900 leading-none">A+</span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Status</span>
                 </div>
              </div>
              <button className="w-full md:w-auto bg-slate-900 text-white px-10 py-5 rounded-[24px] font-black text-[10px] uppercase tracking-[0.2em] shadow-premium active-scale-98 transition-all flex items-center justify-center gap-4 hover:bg-slate-800 min-h-[48px]">
                 Detailed Analysis <ArrowRight size={18} className="text-primary-cobalt" />
              </button>
           </div>
        </div>
      </section>

      {/* Action Grid (2x2) */}
       <section>
        <div className="flex items-center justify-between mb-8 md:mb-10 px-1">
           <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-none text-center md:text-left">Portal Utilities</h3>
           <div className="hidden md:flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary-cobalt shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest underline decoration-2 decoration-primary-cobalt/20">4 Nodes Online</p>
           </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {quickActions.map((action) => (
            <Link 
              key={action.label} 
              to={action.href}
              className="premium-card p-6 md:p-8 flex flex-col items-center justify-center gap-4 md:gap-6 group active-scale-95 hover:border-primary-cobalt/20 min-h-[140px]"
            >
              <div className={cn("p-4 md:p-6 rounded-[24px] md:rounded-[32px] shadow-soft transition-all duration-500 group-hover:scale-110 group-hover:shadow-premium group-hover:bg-white border border-transparent group-hover:border-slate-100", action.bg, action.color)}>
                <action.icon size={24} className="md:w-8 md:h-8" />
              </div>
              <span className="text-[10px] md:text-xs font-black text-slate-900 uppercase tracking-widest text-center">{action.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Achievement Ledger */}
      <section className="bg-ghost-white rounded-[32px] md:rounded-[48px] p-8 md:p-12 space-y-8 md:space-y-10 border border-slate-50">
         <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white shadow-soft flex items-center justify-center text-amber-500 border border-slate-100 shrink-0">
                  <Trophy size={20} className="md:w-6 md:h-6" />
               </div>
               <h4 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">Recognition Archive</h4>
            </div>
            <button className="hidden md:flex p-4 rounded-full bg-white text-slate-400 hover:text-primary-cobalt transition-all shadow-soft active-scale-90">
               <ArrowRight size={20} />
            </button>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="bg-white p-6 md:p-8 rounded-[24px] md:rounded-[32px] shadow-soft flex items-center justify-between group cursor-pointer hover:shadow-premium transition-all border border-transparent hover:border-emerald-100">
               <div className="flex items-center gap-4 md:gap-6">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-[18px] md:rounded-[24px] bg-emerald-50 text-primary-emerald flex items-center justify-center shadow-sm shrink-0">
                     <Sparkles size={24} className="md:w-7 md:h-7" />
                  </div>
                  <div>
                     <p className="text-base md:text-lg font-black text-slate-900 leading-tight">Mathematics Peak</p>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Global percentile Achievement</p>
                  </div>
               </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-[24px] md:rounded-[32px] shadow-soft flex items-center justify-between group cursor-pointer hover:shadow-premium transition-all border border-transparent hover:border-blue-100">
               <div className="flex items-center gap-4 md:gap-6">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-[18px] md:rounded-[24px] bg-blue-50 text-primary-cobalt flex items-center justify-center shadow-sm shrink-0">
                     <GraduationCap size={24} className="md:w-7 md:h-7" />
                  </div>
                  <div>
                     <p className="text-base md:text-lg font-black text-slate-900 leading-tight">Attendance Mastery</p>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">100% Cycle Integrity</p>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default ParentDashboard;
