import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { GraduationCap, Printer, Award, Medal, BookOpen, User, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../utils';

const ParentMarks: React.FC = () => {
  const { user } = useAuth();
  const { students, marks, getStudentResults } = useSchool();
  const child = students.find(s => s.id === user?.studentId);
  const childMarks = marks.filter(m => m.studentId === child?.id);

  const handlePrint = () => {
    window.print();
  };

  const exams = Array.from(new Set(childMarks.map(m => m.examType)));

  return (
    <div className="space-y-10 pb-24 print:p-0 font-['Outfit'] overflow-x-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 print:hidden">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">Academic Records</h2>
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Portal:</span>
            <span className="bg-purple-50 text-purple-700 border border-purple-100 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Result Verification</span>
          </div>
        </div>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handlePrint}
          className="w-full md:w-auto bg-slate-900 text-white px-8 py-5 rounded-[24px] flex items-center justify-center gap-3 transition-all shadow-premium font-black text-xs uppercase tracking-widest min-h-[48px]"
        >
          <Printer size={18} className="text-blue-400" />
          Print Performance Report
        </motion.button>
      </div>

      {exams.length > 0 ? (
        <div className="space-y-12">
          {exams.map((exam, examIdx) => {
            const result = getStudentResults(child?.id || '', exam);
            if (!result) return null;

            return (
              <motion.div 
                key={exam} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: examIdx * 0.1 }}
                className="bg-white rounded-[48px] shadow-sm border border-slate-100 overflow-hidden print:shadow-none print:border-2 print:border-slate-200 print:rounded-3xl"
              >
                {/* Official Header */}
                <div className="bg-slate-900 p-6 md:p-10 text-white relative overflow-hidden">
                  <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20" />
                  <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
                    <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                      <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-2xl md:rounded-3xl p-3 shadow-2xl transform md:-rotate-3 border-4 border-white/10 overflow-hidden shrink-0">
                        <img 
                          src="/assets/logo.png" 
                          alt="Trinity Logo" 
                          className="w-full h-full object-contain"
                          onError={(e) => {
                             (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/trinity/100/100';
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl md:text-3xl font-black tracking-tight leading-none">TRINITY MATRIC</h3>
                        <p className="text-blue-400 font-black uppercase tracking-[0.2em] text-[9px] md:text-[10px]">Higher Secondary School • CBE</p>
                        <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full mt-2 backdrop-blur-md border border-white/10">
                           <span className="text-[10px] font-black uppercase tracking-widest italic">Arise and Shine</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-center md:items-end gap-1.5 md:gap-2 bg-white/5 p-4 md:p-6 rounded-[24px] md:rounded-[32px] backdrop-blur-sm border border-white/10 w-full md:w-auto">
                       <p className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Progress Certificate</p>
                       <p className="text-lg md:text-xl font-black text-white leading-none">{exam}</p>
                       <p className="text-[10px] md:text-sm font-bold text-blue-400 uppercase tracking-widest leading-none">2023-24 Session</p>
                    </div>
                  </div>
                </div>

                {/* Student Info Bar */}
                <div className="px-6 md:px-10 py-6 bg-slate-50 border-b border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                   <div className="space-y-1">
                      <p className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Full Name</p>
                      <p className="text-xs md:text-sm font-black text-slate-900 leading-tight">{child?.name}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Enroll ID</p>
                      <p className="text-xs md:text-sm font-black text-slate-900 leading-tight"># {child?.rollNumber}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Grade</p>
                      <p className="text-xs md:text-sm font-black text-slate-900 leading-tight">Class {child?.class}-{child?.section}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Session Date</p>
                      <p className="text-xs md:text-sm font-black text-slate-900 leading-tight">Mar 2024</p>
                   </div>
                </div>

                <div className="p-6 md:p-10">
                  {/* Desktop Table */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b-4 border-slate-900">
                          <th className="px-4 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Subject Catalogue</th>
                          <th className="px-4 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Max Evaluation</th>
                          <th className="px-4 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Performance Score</th>
                          <th className="px-4 py-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Grade Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y-2 divide-slate-50">
                        {Object.entries(result.marks).map(([subj, rawScore]) => {
                          const score = rawScore as number;
                          return (
                          <tr key={subj} className="hover:bg-slate-50 transition-colors">
                            <td className="px-4 py-6">
                               <div className="flex items-center gap-3">
                                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                                  <span className="text-base font-black text-slate-900">{subj}</span>
                               </div>
                            </td>
                            <td className="px-4 py-6 text-center text-sm font-bold text-slate-400 tabular-nums">100</td>
                            <td className="px-4 py-6 text-center">
                               <span className={cn("text-xl font-black tabular-nums", score >= 40 ? "text-slate-900" : "text-rose-600")}>{score}</span>
                            </td>
                            <td className="px-4 py-6 text-right">
                              <span className={cn(
                                "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border-2",
                                score >= 75 ? "bg-emerald-50 text-emerald-700 border-emerald-100" : 
                                score >= 50 ? "bg-amber-50 text-amber-700 border-amber-100" : 
                                "bg-rose-50 text-rose-700 border-rose-100"
                              )}>
                                {score >= 90 ? 'A+' : score >= 75 ? 'A' : score >= 60 ? 'B' : score >= 50 ? 'C' : 'F'}
                              </span>
                            </td>
                          </tr>
                          );
                        })}
                      </tbody>
                      <tfoot>
                        <tr className="bg-slate-900 text-white rounded-[24px] overflow-hidden">
                          <td className="py-8 px-8 font-black text-xs uppercase tracking-[0.3em] rounded-l-[32px]">TOTAL PERFORMANCE</td>
                          <td className="py-8 text-center font-bold text-slate-400 uppercase text-[10px] tracking-widest tabular-nums">100 Scale</td>
                          <td className="py-8 text-center font-black text-2xl tabular-nums">{result.total}</td>
                          <td className="py-8 px-8 text-right font-black text-xl tabular-nums rounded-r-[32px]">
                            {result.percentage}%
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  {/* Mobile Cards */}
                  <div className="md:hidden space-y-4">
                    {Object.entries(result.marks).map(([subj, rawScore]) => {
                      const score = rawScore as number;
                      return (
                      <div key={subj} className="bg-ghost-white/50 p-5 rounded-[24px] border border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-1.5 h-10 bg-blue-600 rounded-full shrink-0" />
                          <div>
                            <p className="text-sm font-black text-slate-900 leading-tight mb-1">{subj}</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Evaluation: 100 Max</p>
                          </div>
                        </div>
                        <div className="text-right space-y-2">
                          <p className="text-xl font-black text-slate-900 tabular-nums leading-none">{score}</p>
                          <span className={cn(
                            "inline-block px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border",
                            score >= 75 ? "bg-emerald-50 text-emerald-700 border-emerald-100" : 
                            score >= 50 ? "bg-amber-50 text-amber-700 border-amber-100" : 
                            "bg-rose-50 text-rose-700 border-rose-100"
                          )}>
                            {score >= 90 ? 'A+' : score >= 75 ? 'A' : score >= 60 ? 'B' : score >= 50 ? 'C' : 'F'}
                          </span>
                        </div>
                      </div>
                      );
                    })}
                    
                    <div className="bg-slate-900 text-white p-6 rounded-[32px] mt-8 flex flex-col gap-4">
                       <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Total Aggregate</span>
                          <span className="text-2xl font-black tabular-nums">{result.percentage}%</span>
                       </div>
                       <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500" style={{ width: `${result.percentage}%` }} />
                       </div>
                       <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                          <span>Progress Rate</span>
                          <span>{result.total} Points</span>
                       </div>
                    </div>
                  </div>

                  <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
                    <div className="p-6 md:p-8 rounded-[28px] md:rounded-[32px] bg-blue-50 border-2 border-blue-100 flex md:flex-col items-center md:items-start justify-between md:h-40 group hover:bg-blue-600 transition-all duration-500">
                      <Award size={24} className="text-blue-600 md:w-7 md:h-7 group-hover:text-white transition-colors" />
                      <div className="text-right md:text-left">
                        <p className="text-[8px] md:text-[10px] font-black text-blue-600 group-hover:text-white/80 uppercase tracking-widest mb-1 transition-colors leading-none">Global Grade</p>
                        <p className="text-xl md:text-3xl font-black text-slate-900 group-hover:text-white transition-colors leading-none">{result.grade}</p>
                      </div>
                    </div>
                    <div className="p-6 md:p-8 rounded-[28px] md:rounded-[32px] bg-emerald-50 border-2 border-emerald-100 flex md:flex-col items-center md:items-start justify-between md:h-40 group hover:bg-emerald-600 transition-all duration-500">
                      <Medal size={24} className="text-emerald-600 md:w-7 md:h-7 group-hover:text-white transition-colors" />
                      <div className="text-right md:text-left">
                        <p className="text-[8px] md:text-[10px] font-black text-emerald-600 group-hover:text-white/80 uppercase tracking-widest mb-1 transition-colors leading-none">Class Standing</p>
                        <p className="text-xl md:text-3xl font-black text-slate-900 group-hover:text-white transition-colors leading-none">Rank #{result.rank}</p>
                      </div>
                    </div>
                    <div className="p-6 md:p-8 rounded-[28px] md:rounded-[32px] bg-purple-50 border-2 border-purple-100 flex md:flex-col items-center md:items-start justify-between md:h-40 group hover:bg-purple-600 transition-all duration-500">
                      <BookOpen size={24} className="text-purple-600 md:w-7 md:h-7 group-hover:text-white transition-colors" />
                      <div className="text-right md:text-left">
                        <p className="text-[8px] md:text-[10px] font-black text-purple-600 group-hover:text-white/80 uppercase tracking-widest mb-1 transition-colors leading-none">Credit Unit</p>
                        <p className="text-xl md:text-3xl font-black text-slate-900 group-hover:text-white transition-colors leading-none">100 / 100</p>
                      </div>
                    </div>
                    
                    <div className="bg-slate-50 rounded-[28px] md:rounded-[32px] border-4 border-dashed border-slate-200 p-6 flex flex-col items-center justify-center text-center">
                       <CheckCircle2 size={24} className="text-slate-300 mb-2 md:mb-4 md:w-8 md:h-8" />
                       <div className="hidden md:block w-full h-px bg-slate-200 mb-3" />
                       <p className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Office Verification</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-[48px] p-32 text-center border-2 border-dashed border-slate-200 shadow-sm overflow-hidden relative">
          <div className="absolute top-[-20%] left-[-20%] w-64 h-64 bg-slate-50 rounded-full blur-[100px]" />
          <div className="relative z-10 font-black">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-10 text-slate-300 shadow-inner">
               <GraduationCap size={48} />
            </div>
            <h3 className="text-3xl text-slate-900 tracking-tight mb-4">No Evaluated Results</h3>
            <p className="text-slate-400 max-w-sm mx-auto font-bold uppercase tracking-widest text-xs leading-relaxed italic">Assessment records for the current term have not been finalized by the academic department.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParentMarks;
