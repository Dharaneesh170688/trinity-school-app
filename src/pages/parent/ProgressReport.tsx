import React, { useState, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { 
  Download, 
  Printer, 
  TrendingUp, 
  Award, 
  Calendar, 
  BookOpen, 
  User, 
  GraduationCap, 
  ChevronRight, 
  FileText, 
  CheckCircle2,
  Sparkles,
  Zap,
  Target,
  Share2,
  Lock,
  Phone,
  Mail as MailIcon
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, 
  AreaChart, Area
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils';

const ProgressReport: React.FC = () => {
  const { user } = useAuth();
  const { students, getStudentResults } = useSchool();
  const reportRef = useRef<HTMLDivElement>(null);
  
  const student = students.find(s => s.id === user?.studentId);
  const [selectedExam, setSelectedExam] = useState<'Quarterly' | 'Half-Yearly' | 'Annual'>('Quarterly');
  const results = student ? getStudentResults(student.id, selectedExam) : null;

  const examTypes = ['Quarterly', 'Half-Yearly', 'Annual'];
  const progressData = examTypes.map(exam => {
    const res = student ? getStudentResults(student.id, exam) : null;
    return {
      name: exam,
      percentage: res?.percentage || 0,
      total: res?.total || 0
    };
  });

  const radarData = results ? Object.entries(results.marks).map(([subject, score]) => ({
    subject,
    score,
    fullMark: 100
  })) : [];

  // Mock Teacher & Feedback Data for the Lakeside Style Report
  const subjectInsights: { [key: string]: { teacher: string, feedback: string } } = {
    'Math': { teacher: 'Mr. Rajesh', feedback: 'Demonstrates a strong understanding of mathematical logic but needs to focus on complex calculus.' },
    'Science': { teacher: 'Ms. Priya', feedback: 'Exceptional lab participation and strong grasp of scientific methodology.' },
    'English': { teacher: 'Mrs. Lakshmi', feedback: 'Creative writing skills are excellent. Consistent participation in literary clubs.' },
    'Social': { teacher: 'Mr. Kumar', feedback: 'Strong interest in historical events. Needs to improve on map-point accuracy.' },
    'Tamil': { teacher: 'Mr. Selvam', feedback: 'Excellent vocabulary and deep rooted appreciation for literature.' }
  };

  const handlePrint = () => window.print();

  if (!student) return <div className="p-20 text-center font-black text-slate-400 font-['Outfit']">SESSION_STUDENT_NOT_FOUND</div>;

  return (
    <div className="space-y-8 md:space-y-12 pb-24 px-0 font-['Outfit'] overflow-x-hidden">
      {/* Page Header (Digital Only) */}
      <section className="flex flex-col gap-6 no-print">
        <div className="space-y-4">
           <div className="inline-flex items-center gap-2 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
              <Sparkles size={14} className="text-purple-600" />
              <span className="text-[10px] font-black text-purple-600 uppercase tracking-widest leading-none">Academic Ledger</span>
           </div>
           <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">Student Performance Hub</h2>
           <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-[10px] font-black text-white">
                 {student.name.charAt(0)}
              </div>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{student.name}</p>
           </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handlePrint}
            className="group premium-card flex-1 md:flex-none px-5 py-4 flex items-center justify-center gap-3 hover:border-purple-600/20 active-scale-95 border-slate-100"
          >
            <Printer size={16} className="text-slate-400 group-hover:text-purple-600 transition-colors shrink-0" />
            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Print</span>
          </button>
          <button className="bg-slate-900 text-white flex-1 md:flex-none px-5 py-4 rounded-[20px] flex items-center justify-center gap-3 shadow-premium hover:bg-slate-800 active-scale-95 transition-all">
            <Download size={16} className="text-purple-400 shrink-0" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Export</span>
          </button>
        </div>
      </section>

      {/* Main Analytics Dashboard (Digital Only) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 no-print">
        <div className="lg:col-span-8 space-y-6 md:space-y-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="premium-card p-5 md:p-12 space-y-6 md:space-y-10"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Growth Velocity</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Institutional Attainment Cycle</p>
              </div>
              <div className="flex items-center gap-4 bg-ghost-white px-5 py-2.5 rounded-full border border-slate-100">
                 <div className="w-2 h-2 rounded-full bg-purple-600 shadow-[0_0_10px_rgba(147,51,234,0.5)]" />
                 <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Scored Index</span>
              </div>
            </div>
            
            <div className="h-[360px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressData}>
                    <defs>
                       <linearGradient id="colorPerc" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#9333ea" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#9333ea" stopOpacity={0}/>
                       </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="10 10" vertical={false} stroke="#F1F5F9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 800, textTransform: 'uppercase' }} 
                      dy={20}
                    />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 700 }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ fontWeight: 800, fontSize: '12px', color: '#9333ea' }}
                      cursor={{ stroke: '#9333ea', strokeWidth: 2, strokeDasharray: '5 5' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="percentage" 
                      stroke="#9333ea" 
                      strokeWidth={6} 
                      fillOpacity={1} 
                      fill="url(#colorPerc)"
                      dot={{ fill: '#9333ea', strokeWidth: 5, r: 6, stroke: '#FFFFFF' }}
                      activeDot={{ r: 10, strokeWidth: 0, fill: '#9333ea' }}
                    />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               className="premium-card p-5 md:p-12"
             >
                <div className="flex items-center gap-4 mb-10">
                   <div className="p-3 rounded-2xl bg-purple-50 text-purple-600">
                      <Target size={24} />
                   </div>
                   <h3 className="text-xl font-black text-slate-900 tracking-tight">Competency Nodes</h3>
                </div>
                <div className="h-[320px] flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                      <PolarGrid stroke="#F1F5F9" strokeWidth={2} />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748B', fontSize: 11, fontWeight: 800, textTransform: 'uppercase' }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar name="Student" dataKey="score" stroke="#9333ea" strokeWidth={4} fill="#9333ea" fillOpacity={0.15} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
             </motion.div>

             <div className="space-y-6 md:space-y-10">
                <motion.div 
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   className="bg-slate-900 p-6 md:p-12 rounded-[32px] md:rounded-[48px] text-white shadow-premium relative overflow-hidden group active-scale-98 transition-all"
                >
                   <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-purple-500/10 rounded-full blur-[60px]" />
                   <div className="relative z-10 space-y-8">
                      <div className="flex items-center justify-between">
                         <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Global Standings</p>
                         <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-purple-400">
                            <Award size={28} />
                         </div>
                      </div>
                      <div>
                         <h4 className="text-5xl font-black tracking-tighter tabular-nums">Rank #{results?.rank || '—'}</h4>
                         <p className="text-[10px] font-black mt-4 text-emerald-400 uppercase tracking-[0.2em]">Institutional Excellency Node Achieved</p>
                      </div>
                      <div className="h-px w-full bg-white/5" />
                      <div className="flex gap-4">
                         <div className="flex-1 p-4 rounded-3xl bg-white/5 border border-white/5">
                            <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Percentile</p>
                            <p className="text-xl font-black text-white">98th</p>
                         </div>
                         <div className="flex-1 p-4 rounded-3xl bg-white/5 border border-white/5">
                            <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Status</p>
                            <p className="text-xl font-black text-emerald-400">Top 5%</p>
                         </div>
                      </div>
                   </div>
                </motion.div>

                <div className="premium-card p-10 space-y-6 flex items-start gap-6 bg-ghost-white/50 border-slate-100">
                    <div className="w-14 h-14 rounded-3xl bg-white shadow-soft text-purple-600 flex items-center justify-center shrink-0 border border-slate-100">
                       <Zap size={24} />
                    </div>
                    <div className="space-y-2">
                       <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Cognitive Insight</h4>
                       <p className="text-sm font-medium text-slate-600 leading-relaxed italic">
                          "Exhibiting exceptional retention in <span className="text-slate-900 font-bold underline decoration-purple-600/30">Science Cycle</span>. Strategic focus on laboratory nodes is translating to measurable performance spikes."
                       </p>
                    </div>
                </div>
             </div>
          </div>
        </div>

        {/* Selection Logic (Digital Only) */}
        <div className="lg:col-span-4 space-y-6 md:space-y-10">
          <div className="premium-card p-5 md:p-10 space-y-6 md:space-y-8">
             <h3 className="text-2xl font-black text-slate-900 tracking-tight">Cycle Select</h3>
             <div className="grid grid-cols-1 gap-4">
                {examTypes.map((exam) => (
                  <button
                    key={exam}
                    onClick={() => setSelectedExam(exam as any)}
                    className={cn(
                      "w-full p-8 rounded-[36px] flex items-center justify-between transition-all border-4 group active-scale-95",
                      selectedExam === exam 
                        ? "bg-white text-slate-900 border-purple-600 shadow-premium" 
                        : "bg-ghost-white text-slate-400 border-transparent hover:border-slate-200"
                    )}
                  >
                    <div className="flex items-center gap-6">
                       <div className={cn("w-12 h-12 rounded-[20px] flex items-center justify-center transition-all", selectedExam === exam ? "bg-purple-600 text-white" : "bg-white text-slate-300")}>
                          <FileText size={20} />
                       </div>
                       <div className="text-left">
                          <span className="text-xs font-black uppercase tracking-[0.1em]">{exam}</span>
                          <p className="text-[9px] font-bold text-slate-400 border-t border-slate-100 mt-1 pt-1">Academic Cycle Ref-26</p>
                       </div>
                    </div>
                    {selectedExam === exam ? <CheckCircle2 size={24} className="text-emerald-500" /> : <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />}
                  </button>
                ))}
             </div>
          </div>

          <div className="bg-purple-600 p-6 md:p-12 rounded-[32px] md:rounded-[56px] text-white shadow-premium relative overflow-hidden group cursor-pointer active-scale-95 transition-all">
             <div className="absolute top-[-10%] right-[-10%] w-48 h-48 bg-white/20 rounded-full blur-[60px]" />
             <div className="relative z-10 space-y-6 md:space-y-10">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-[28px] md:rounded-[32px] bg-white/10 flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform">
                   <Lock size={32} className="text-purple-200" />
                </div>
                <div className="space-y-3">
                   <h3 className="text-xl md:text-3xl font-black tracking-tighter leading-tight">Official Validated Transcript</h3>
                   <p className="text-sm font-medium text-purple-100/70 leading-relaxed">Secure institutional validation for global curriculum processing.</p>
                </div>
                <button className="w-full py-6 bg-white text-purple-600 rounded-[28px] text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl hover:bg-white/90 transition-all flex items-center justify-center gap-4">
                   Initialize Request <Share2 size={16} />
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* Printable Report (High-Fidelity Lakeside Style) */}
      <section className="print-only" ref={reportRef}>
         <div className="report-container bg-white">
            {/* Header branding */}
            <div className="flex flex-col items-center justify-center text-center space-y-2 mb-10 pt-4">
               <img src="/assets/logo.png" className="w-24 h-24 mb-2 object-contain" alt="Trinity Logo" onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/trinity-logo/100/100')} />
               <h1 className="text-2xl font-black text-slate-800 tracking-wide uppercase">Trinity Matric, Hr. Sec. School</h1>
               <p className="text-xs font-bold text-slate-500 tracking-widest">123 Trinity Street, Coimbatore, Tamil Nadu 641045</p>
            </div>

            {/* Title Section */}
            <div className="text-center space-y-1 mb-8">
               <h2 className="text-5xl font-black text-purple-600 tracking-tighter uppercase leading-none">School Progress</h2>
               <h3 className="text-xl font-bold text-slate-400 tracking-[0.5em] uppercase">Report Card</h3>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-y-6 gap-x-12 border-y-2 border-slate-100 py-8 mb-8">
               <div className="flex gap-4">
                  <span className="text-sm font-black text-slate-900 uppercase min-w-[80px]">Student</span>
                  <span className="text-sm font-medium text-slate-600">{student.name}</span>
               </div>
               <div className="flex gap-4">
                  <span className="text-sm font-black text-slate-900 uppercase min-w-[80px]">Semester</span>
                  <span className="text-sm font-medium text-slate-600">{selectedExam === 'Quarterly' ? 'I' : selectedExam === 'Half-Yearly' ? 'II' : 'Final'}</span>
               </div>
               <div className="flex gap-4">
                  <span className="text-sm font-black text-slate-900 uppercase min-w-[80px]">Grade</span>
                  <span className="text-sm font-medium text-slate-600">{student.class} - {student.section}</span>
               </div>
               <div className="flex gap-4">
                  <span className="text-sm font-black text-slate-900 uppercase min-w-[80px]">School Year</span>
                  <span className="text-sm font-medium text-slate-600">2025-2026</span>
               </div>
            </div>

            {/* Section Tag */}
            <div className="flex justify-center mb-8">
               <div className="bg-slate-200 text-slate-900 px-10 py-2.5 rounded-full font-black text-sm uppercase tracking-[0.3em]">
                  Student Report
               </div>
            </div>

            {/* Grade Table */}
            <table className="w-full border-collapse mb-12">
               <thead>
                  <tr className="bg-purple-600 text-white">
                     <th className="py-4 px-6 text-sm font-black uppercase tracking-widest text-left">Subject</th>
                     <th className="py-4 px-2 text-sm font-black uppercase tracking-widest text-center">Grade</th>
                     <th className="py-4 px-6 text-sm font-black uppercase tracking-widest text-left">Teacher</th>
                     <th className="py-4 px-6 text-sm font-black uppercase tracking-widest text-left">Feedback</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                  {results && Object.entries(results.marks).map(([subject, score]) => (
                     <tr key={subject} className="bg-white">
                        <td className="py-4 px-6 text-base font-black text-slate-900">{subject}</td>
                        <td className="py-4 px-2 text-base font-bold text-slate-600 text-center">
                           {(score as number) >= 90 ? 'A+' : (score as number) >= 75 ? 'A-' : (score as number) >= 60 ? 'B+' : 'B'}
                        </td>
                        <td className="py-4 px-6 text-sm font-medium text-slate-500">{subjectInsights[subject]?.teacher || 'Mr. Admin'}</td>
                        <td className="py-4 px-6 text-[11px] font-medium text-slate-600 leading-snug max-w-xs">{subjectInsights[subject]?.feedback || 'Consistent performance throughout the cycle.'}</td>
                     </tr>
                  ))}
               </tbody>
            </table>

            {/* Footer Section */}
            <div className="grid grid-cols-12 gap-10">
               {/* Additional Notes */}
               <div className="col-span-8 border border-slate-100 rounded-3xl p-8 space-y-6">
                  <h4 className="text-sm font-black text-purple-600 uppercase tracking-widest text-center">Additional Notes</h4>
                  <ul className="space-y-3">
                     <li className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                        <p className="text-xs font-medium text-slate-600 leading-relaxed">
                           {student.name} is a well-rounded student who is consistently involved in institutional leadership and athletic nodes.
                        </p>
                     </li>
                     <li className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                        <p className="text-xs font-medium text-slate-600 leading-relaxed">
                           Currently on track to graduate with honors, assuming target attainment in the final Annual Cycle.
                        </p>
                     </li>
                  </ul>
               </div>

               {/* Parent Signature */}
               <div className="col-span-4 border border-slate-100 rounded-3xl p-8 space-y-8 flex flex-col items-center">
                  <h4 className="text-sm font-black text-purple-600 uppercase tracking-widest">Parent's Signature</h4>
                  <div className="w-full h-px bg-slate-200 mt-auto" />
                  <p className="text-sm font-bold text-slate-800">{student.name.split(' ')[0]} Parent</p>
               </div>
            </div>

            {/* Bottom Contact Bar */}
            <div className="mt-16 flex items-center justify-between pt-8 border-t border-slate-50">
               <div className="flex gap-10">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
                        <Phone size={14} />
                     </div>
                     <span className="text-xs font-bold text-slate-500">(+91) 422 123 4567</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
                        <MailIcon size={14} />
                     </div>
                     <span className="text-xs font-bold text-slate-500">registrar@trinity.edu</span>
                  </div>
               </div>
               <div className="h-6 w-32 bg-purple-600 rounded-full opacity-20" />
            </div>
         </div>
      </section>

      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          body { 
             background: white !important; 
             margin: 0 !important; 
             padding: 0 !important; 
             -webkit-print-color-adjust: exact;
             print-color-adjust: exact;
          }
          .report-container {
             padding: 2.5cm;
             min-height: 297mm; /* A4 height */
             width: 210mm;      /* A4 width */
             margin: 0 auto;
          }
          @page { 
             margin: 0; 
             size: A4 portrait; 
          }
        }
        .print-only { display: none; }
      `}</style>
    </div>
  );
};

export default ProgressReport;
