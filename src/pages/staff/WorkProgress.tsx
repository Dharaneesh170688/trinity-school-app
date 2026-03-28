import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { useAuth } from '../../context/AuthContext';
import { BookOpen, CheckCircle2, Circle, Clock, MoreVertical, Plus, Target, TrendingUp, Calendar, LayoutGrid, List, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils';
import { Chapter } from '../../types';

const WorkProgressPage: React.FC = () => {
  const { user } = useAuth();
  const { workProgress, updateWorkProgress } = useSchool();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedSubject, setSelectedSubject] = useState(workProgress[0]?.id);

  const staffProgress = workProgress.filter(wp => wp.teacherId === user?.id || user?.role === 'admin');
  const activeSubject = staffProgress.find(wp => wp.id === selectedSubject) || staffProgress[0];

  const handleStatusChange = (chapterId: string, newStatus: Chapter['status']) => {
    if (!activeSubject) return;
    const updatedChapters = activeSubject.chapters.map(c => 
      c.id === chapterId ? { ...c, status: newStatus, completionDate: newStatus === 'Completed' ? new Date().toISOString().split('T')[0] : undefined } : c
    );
    updateWorkProgress(activeSubject.id, updatedChapters);
  };

  const getStatusColor = (status: Chapter['status']) => {
    switch (status) {
      case 'Completed': return 'text-primary-emerald bg-emerald-50 border-emerald-100';
      case 'In Progress': return 'text-amber-500 bg-amber-50 border-amber-100';
      default: return 'text-slate-400 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="space-y-8 md:space-y-12 pb-24 overflow-x-hidden">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-4">
           <div className="inline-flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              <Sparkles size={14} className="text-primary-cobalt" />
              <span className="text-[10px] font-black text-primary-cobalt uppercase tracking-widest leading-none">Curricula Velocity</span>
           </div>
           <h2 className="text-4xl font-black text-slate-900 tracking-tight">Academic Progress</h2>
           <p className="text-sm font-medium text-slate-500">Real-time mapping of syllabus completion and instructional milestones.</p>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="bg-white p-1.5 rounded-2xl shadow-soft border border-slate-100 flex">
              <button 
                onClick={() => setViewMode('grid')}
                className={cn("p-3 rounded-xl transition-all active-scale-95", viewMode === 'grid' ? "bg-slate-900 text-white shadow-premium" : "text-slate-400 hover:text-slate-600")}
              >
                <LayoutGrid size={20} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={cn("p-3 rounded-xl transition-all active-scale-95", viewMode === 'list' ? "bg-slate-900 text-white shadow-premium" : "text-slate-400 hover:text-slate-600")}
              >
                <List size={20} />
              </button>
           </div>
           <button className="bg-slate-900 text-white px-8 py-4 rounded-[20px] flex items-center justify-center gap-4 transition-all shadow-premium font-black text-xs uppercase tracking-widest hover:bg-slate-800 active-scale-98">
             <Plus size={20} className="text-primary-cobalt" />
             New Module
           </button>
        </div>
      </section>

      {/* Subject Selector Chips */}
      <section className="flex gap-4 overflow-x-auto pb-4 scrollbar-none">
        {staffProgress.map((wp) => (
          <button
            key={wp.id}
            onClick={() => setSelectedSubject(wp.id)}
            className={cn(
              "px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all whitespace-nowrap border-2 active-scale-95",
              selectedSubject === wp.id 
                ? "bg-white text-primary-cobalt border-primary-cobalt shadow-soft" 
                : "bg-white text-slate-400 border-transparent hover:border-slate-100"
            )}
          >
            {wp.subject} — Class {wp.class}
          </button>
        ))}
      </section>

      {activeSubject ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Dashboard Sidebar */}
          <div className="lg:col-span-4 space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="premium-card p-10 relative overflow-hidden"
            >
              <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-blue-50 rounded-full blur-[60px] opacity-50" />
              <div className="relative z-10 space-y-8">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-[24px] bg-primary-cobalt text-white flex items-center justify-center shadow-premium">
                    <TrendingUp size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 leading-tight">Class Metrics</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Global Completion Node</p>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Syllabus Density</span>
                      <span className="text-4xl font-black text-slate-900 tabular-nums leading-none">
                        {Math.round((activeSubject.completedChapters / activeSubject.totalChapters) * 100)}%
                      </span>
                    </div>
                    <div className="h-4 bg-ghost-white rounded-full overflow-hidden border border-slate-50 p-1">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(activeSubject.completedChapters / activeSubject.totalChapters) * 100}%` }}
                        className="h-full bg-gradient-to-r from-primary-cobalt to-indigo-500 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.3)]"
                      />
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                       <CheckCircle2 size={12} className="text-primary-emerald" />
                       {activeSubject.completedChapters} OF {activeSubject.totalChapters} MODULES ARCHIVED
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 rounded-3xl bg-ghost-white border border-slate-50 group hover:border-emerald-100 transition-all">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Velocity</p>
                      <p className="text-2xl font-black text-primary-emerald">+12.4%</p>
                    </div>
                    <div className="p-6 rounded-3xl bg-ghost-white border border-slate-50 group hover:border-blue-100 transition-all">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Cycle Left</p>
                      <p className="text-2xl font-black text-primary-cobalt">42d</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-900 p-10 rounded-[40px] shadow-premium space-y-8 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-cobalt rounded-full blur-[80px] opacity-20" />
              <div className="relative z-10">
                <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-3">
                   <Target className="text-primary-cobalt" size={20} />
                   Critical Timeline
                </h3>
                <div className="space-y-5 mt-8">
                   {[
                     { task: 'Assessment Phase Cycle I', date: 'APR 15', icon: AlertCircle, color: 'text-amber-400' },
                     { task: 'Laboratory Dossier Submission', date: 'MAY 05', icon: Calendar, color: 'text-blue-400' },
                     { task: 'Global Revision Protocol', date: 'MAY 20', icon: Sparkles, color: 'text-emerald-400' }
                   ].map((m, i) => (
                     <div key={i} className="flex items-center justify-between p-5 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group cursor-pointer active-scale-95">
                        <div className="flex items-center gap-4">
                           <div className={cn("p-2 rounded-xl bg-white/5", m.color)}>
                              <m.icon size={16} />
                           </div>
                           <span className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors">{m.task}</span>
                        </div>
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-primary-cobalt transition-colors">{m.date}</span>
                     </div>
                   ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Module Grid/List */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {viewMode === 'grid' ? (
                <motion.div 
                  key="grid"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                  {activeSubject.chapters.map((chapter, idx) => (
                    <motion.div
                      key={chapter.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className="premium-card p-10 flex flex-col gap-10 group hover:border-primary-cobalt/20"
                    >
                      <div className="flex justify-between items-start">
                        <div className={cn("p-4 rounded-2xl border transition-all shadow-sm", getStatusColor(chapter.status))}>
                          {chapter.status === 'Completed' ? <CheckCircle2 size={24} /> : chapter.status === 'In Progress' ? <Clock size={24} /> : <Circle size={24} />}
                        </div>
                        <button className="p-2 text-slate-300 hover:text-slate-900 transition-colors bg-ghost-white rounded-xl">
                          <MoreVertical size={20} />
                        </button>
                      </div>
                      
                      <div className="space-y-4">
                         <h4 className="text-2xl font-black text-slate-900 leading-tight group-hover:text-primary-cobalt transition-colors">{chapter.title}</h4>
                         <p className="text-xs font-medium text-slate-500 leading-relaxed italic opacity-0 group-hover:opacity-100 transition-all">Curriculum segment detailed metadata and learning objectives.</p>
                      </div>
                      
                      <div className="flex items-center justify-between pt-6 border-t border-slate-50 mt-auto">
                        <div className="relative inline-block">
                           <select 
                             value={chapter.status}
                             onChange={(e) => handleStatusChange(chapter.id, e.target.value as Chapter['status'])}
                             className={cn(
                               "text-[10px] font-black uppercase tracking-widest pl-4 pr-10 py-3 rounded-xl border-2 transition-all appearance-none cursor-pointer outline-none active-scale-95 shadow-sm",
                               getStatusColor(chapter.status)
                             )}
                           >
                             <option value="Planned">Planned</option>
                             <option value="In Progress">In Progress</option>
                             <option value="Completed">Completed</option>
                           </select>
                           <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                              <ArrowRight size={12} className="rotate-90" />
                           </div>
                        </div>
                        
                        {chapter.completionDate ? (
                          <div className="flex items-center gap-2 text-slate-400">
                             <Calendar size={12} className="text-primary-emerald" />
                             <span className="text-[10px] font-black uppercase tracking-widest">{chapter.completionDate}</span>
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-ghost-white border border-slate-100" />
                        )}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  key="list"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="premium-card overflow-hidden"
                >
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-ghost-white/50 border-b border-slate-50">
                        <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Instructional Unit</th>
                        <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol Status</th>
                        <th className="px-10 py-6 text-[10px) font-black text-slate-400 uppercase tracking-widest">Validation Date</th>
                        <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Terminal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {activeSubject.chapters.map((chapter) => (
                        <tr key={chapter.id} className="hover:bg-ghost-white transition-all group">
                          <td className="px-10 py-8">
                             <div className="flex items-center gap-4">
                                <div className={cn("w-2 h-2 rounded-full", chapter.status === 'Completed' ? "bg-primary-emerald shadow-[0_0_10px_rgba(16,185,129,0.5)]" : "bg-slate-200")} />
                                <span className="text-base font-black text-slate-900 group-hover:text-primary-cobalt transition-colors">{chapter.title}</span>
                             </div>
                          </td>
                          <td className="px-10 py-8">
                            <span className={cn("inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border", getStatusColor(chapter.status))}>
                              {chapter.status}
                            </span>
                          </td>
                          <td className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-widest tabular-nums">{chapter.completionDate || 'PENDING'}</td>
                          <td className="px-10 py-8 text-right">
                             <button className="p-3 bg-white text-slate-400 hover:text-primary-cobalt hover:bg-white rounded-xl transition-all border border-slate-100 shadow-soft active-scale-90 opacity-0 group-hover:opacity-100">
                               <MoreVertical size={18} />
                             </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <div className="premium-card p-32 text-center space-y-8 bg-ghost-white/30 border-2 border-dashed border-slate-200">
           <div className="w-24 h-24 bg-white rounded-[40px] flex items-center justify-center mx-auto text-slate-200 shadow-soft">
              <BookOpen size={48} />
           </div>
           <div>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight leading-none">Curricula Dormant</h3>
              <p className="text-slate-500 font-medium mt-4 max-w-xs mx-auto leading-relaxed">No subject assignments verified for the active instructional cycle.</p>
           </div>
           <button className="bg-slate-900 text-white px-10 py-5 rounded-[24px] font-black text-[10px] uppercase tracking-widest shadow-premium active-scale-95 transition-all">
              Initialize Registry
           </button>
        </div>
      )}
    </div>
  );
};

export default WorkProgressPage;
