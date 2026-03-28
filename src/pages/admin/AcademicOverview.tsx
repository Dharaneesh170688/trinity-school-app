import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Cell, AreaChart, Area, PieChart, Pie 
} from 'recharts';
import { 
  GraduationCap, Users, TrendingUp, BookOpen, ChevronRight, 
  Search, Filter, ArrowUpRight, Award, Zap, Sparkles, Target, 
  Activity, ShieldCheck, Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils';

const AcademicOverview: React.FC = () => {
  const { students, marks, workProgress } = useSchool();
  const [selectedClass, setSelectedClass] = useState('10');

  const categories = ['10', '11', '12'];
  
  // Calculate class average
  const classStudents = students.filter(s => s.class === selectedClass);
  const classMarks = marks.filter(m => classStudents.some(s => s.id === m.studentId));
  
  const subjects = Array.from(new Set(classMarks.map(m => m.subject)));
  const subjectAverages = subjects.map(subject => {
    const sMarks = classMarks.filter(m => m.subject === subject);
    const avg = sMarks.reduce((acc, m) => acc + m.marks, 0) / (sMarks.length || 1);
    return { subject, average: Number(avg.toFixed(1)) };
  });

  const syllabusProgress = workProgress.filter(wp => wp.class === selectedClass);
  const totalSyllabusAvg = syllabusProgress.reduce((acc, wp) => acc + (wp.completedChapters / wp.totalChapters), 0) / (syllabusProgress.length || 1) * 100;

  const distributionData = [
    { name: 'Elite (90%+)', value: classStudents.filter(s => {
      const sMarks = marks.filter(m => m.studentId === s.id);
      const avg = sMarks.reduce((acc, m) => acc + m.marks, 0) / (sMarks.length || 1);
      return avg >= 90;
    }).length },
    { name: 'Superior (75-90%)', value: classStudents.filter(s => {
      const sMarks = marks.filter(m => m.studentId === s.id);
      const avg = sMarks.reduce((acc, m) => acc + m.marks, 0) / (sMarks.length || 1);
      return avg >= 75 && avg < 90;
    }).length },
    { name: 'Proficient (60-75%)', value: classStudents.filter(s => {
      const sMarks = marks.filter(m => m.studentId === s.id);
      const avg = sMarks.reduce((acc, m) => acc + m.marks, 0) / (sMarks.length || 1);
      return avg >= 60 && avg < 75;
    }).length },
    { name: 'Developing (<60%)', value: classStudents.filter(s => {
      const sMarks = marks.filter(m => m.studentId === s.id);
      const avg = sMarks.reduce((acc, m) => acc + m.marks, 0) / (sMarks.length || 1);
      return avg < 60;
    }).length },
  ];

  const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#F1F5F9'];

  return (
    <div className="space-y-8 md:space-y-12 pb-24 overflow-x-hidden">
      {/* Page Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="space-y-4">
           <div className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              <Sparkles size={12} className="text-primary-cobalt" />
              <span className="text-[10px] font-black text-primary-cobalt uppercase tracking-[0.2em] leading-none">Intelligence</span>
           </div>
           <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">Academic Overview</h2>
           <p className="text-xs md:text-sm font-medium text-slate-500">Cross-grade performance metrics and curriculum saturation.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white p-2 rounded-[24px] shadow-soft border border-slate-100 overflow-x-auto scrollbar-none snap-x">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedClass(c)}
              className={cn(
                "px-6 py-3 rounded-[18px] font-black text-[10px] uppercase tracking-[0.2em] transition-all border-2 whitespace-nowrap snap-center",
                selectedClass === c 
                  ? "bg-slate-900 text-white border-slate-900 shadow-premium" 
                  : "bg-transparent text-slate-400 border-transparent active:bg-ghost-white"
              )}
            >
              Grade {c}
            </button>
          ))}
        </div>
      </section>

      {/* Metric Grid */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        {[
          { label: 'Attainment', value: `${(subjectAverages.reduce((acc, s) => acc + s.average, 0) / (subjectAverages.length || 1)).toFixed(1)}%`, icon: Award, color: 'text-primary-cobalt', bg: 'bg-blue-50' },
          { label: 'Syllabus', value: `${totalSyllabusAvg.toFixed(1)}%`, icon: BookOpen, color: 'text-primary-emerald', bg: 'bg-emerald-50' },
          { label: 'Top Performers', value: distributionData[0].value, icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Census', value: classStudents.length, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        ].map((stat, idx) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="premium-card p-4 md:p-8 flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3 md:gap-6 group transition-all"
          >
            <div className={cn("p-4 md:p-5 rounded-2xl md:rounded-[24px] shadow-sm transform group-hover:scale-110", stat.bg, stat.color)}>
              <stat.icon size={20} className="md:w-7 md:h-7" />
            </div>
            <div>
              <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 leading-none">{stat.label}</p>
              <p className="text-xl md:text-3xl font-black text-slate-900 tabular-nums tracking-tighter leading-none">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Subject Matrix Chart */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-8 premium-card p-4 md:p-12 space-y-6 md:space-y-10"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">Attainment Matrix</h3>
              <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Cross-curricula telemetry</p>
            </div>
            <div className="flex items-center justify-center gap-3 bg-ghost-white px-5 py-2.5 rounded-full border border-slate-100">
               <Activity size={14} className="text-primary-cobalt animate-pulse" />
               <span className="text-[9px] md:text-[10px] font-black text-slate-900 uppercase tracking-widest">Active Intake</span>
            </div>
          </div>
          
          <div className="h-[240px] md:h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectAverages} margin={{ top: 20, right: 0, left: -30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="10 10" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 8, fontWeight: 800, textTransform: 'uppercase' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 8, fontWeight: 700 }} />
                <Tooltip 
                   cursor={{ fill: '#F8FAFC', radius: 10 }}
                   contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)' }}
                   itemStyle={{ fontWeight: 800, fontSize: '10px', textTransform: 'uppercase', color: '#2563EB' }}
                />
                <Bar dataKey="average" radius={[12, 12, 4, 4]} barSize={32}>
                   {subjectAverages.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.average >= 85 ? '#9333ea' : entry.average >= 70 ? '#2563EB' : '#10B981'} />
                   ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Grade Distribution Pie */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-4 premium-card p-6 md:p-12 flex flex-col"
        >
          <div className="space-y-2 mb-6 md:mb-10 text-center md:text-left">
             <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">Academic Split</h3>
             <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">Grade {selectedClass} distribution logic</p>
          </div>
          
          <div className="flex-1 relative flex items-center justify-center min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={85}
                  outerRadius={115}
                  paddingAngle={10}
                  dataKey="value"
                  stroke="none"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="hover:opacity-80 transition-opacity cursor-pointer focus:outline-none" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-1">Census</p>
              <p className="text-4xl font-black text-slate-900 tracking-tighter tabular-nums leading-none">{classStudents.length}</p>
            </div>
          </div>

          <div className="space-y-3 mt-6 md:mt-10">
            {distributionData.map((entry, index) => (
              <div key={entry.name} className="flex items-center justify-between p-4 md:p-5 rounded-[20px] md:rounded-[24px] bg-ghost-white border border-slate-100 group transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                  <span className="text-[9px] md:text-[10px] font-black text-slate-600 uppercase tracking-widest">{entry.name}</span>
                </div>
                <span className="text-xs font-black text-slate-900 tabular-nums">{entry.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Syllabus Saturation Hub */}
      <section className="bg-slate-900 p-8 md:p-12 rounded-[32px] md:rounded-[56px] shadow-premium relative overflow-hidden group">
         <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-primary-cobalt/10 rounded-full blur-[100px] pointer-events-none" />
         
         <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8 mb-10 md:mb-16 relative z-10 text-center md:text-left">
            <div className="space-y-2">
               <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">Curricula Saturation</h3>
               <p className="text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Institutional telemetry</p>
            </div>
            <button className="bg-white/10 text-white px-6 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border border-white/10 active:bg-white/20 transition-all flex items-center justify-center gap-3">
               Full Registry <Globe size={14} />
            </button>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
             {syllabusProgress.map((wp, idx) => (
              <motion.div 
                key={wp.id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 md:p-10 rounded-[28px] md:rounded-[40px] bg-white/5 border border-white/5 group transition-all duration-500 active:bg-white/10"
              >
                 <div className="flex justify-between items-start mb-6 md:mb-10">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-[28px] bg-primary-cobalt flex items-center justify-center text-white shadow-premium">
                       <BookOpen size={20} className="md:w-7 md:h-7" />
                    </div>
                    <div className="text-right">
                       <p className="text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Saturation</p>
                       <span className="text-lg md:text-xl font-black text-primary-emerald tabular-nums">
                          {Math.round((wp.completedChapters / wp.totalChapters) * 100)}%
                       </span>
                    </div>
                 </div>
                 <h4 className="text-xl md:text-2xl font-black text-white mb-6 md:mb-8 tracking-tight">{wp.subject}</h4>
                 <div className="h-1.5 md:h-2 bg-white/5 rounded-full overflow-hidden mb-4 md:mb-6">
                    <motion.div 
                       initial={{ width: 0 }}
                       animate={{ width: `${(wp.completedChapters / wp.totalChapters) * 100}%` }}
                       className="h-full bg-gradient-to-r from-primary-cobalt to-primary-emerald"
                    />
                 </div>
                 <div className="flex justify-between items-center bg-slate-800/30 p-3 md:p-4 rounded-xl md:rounded-2xl border border-white/5">
                    <div className="flex items-center gap-2">
                       <ShieldCheck size={12} className="text-primary-emerald" />
                       <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">Chapters Mastery</span>
                    </div>
                    <span className="text-[10px] md:text-xs font-black text-white tabular-nums">{wp.completedChapters} / {wp.totalChapters}</span>
                 </div>
              </motion.div>
            ))}
         </div>
      </section>
    </div>
  );
};

export default AcademicOverview;
