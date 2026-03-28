import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { FileUp, Download, CheckCircle2, AlertCircle, Table as TableIcon, FileSpreadsheet, Settings2, Trash2, ArrowRight } from 'lucide-react';
import * as XLSX from 'xlsx';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils';

const MarksEntry: React.FC = () => {
  const { students, addMarks } = useSchool();
  const [selectedClass, setSelectedClass] = useState('10');
  const [subject, setSubject] = useState('Mathematics');
  const [examType, setExamType] = useState('Quarterly');
  const [excelData, setExcelData] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const filteredStudents = students.filter(s => s.class === selectedClass);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target?.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws);
      setExcelData(data);
      setIsUploading(false);
    };
    reader.readAsBinaryString(file);
  };

  const handleProcessExcel = () => {
    if (excelData.length === 0) return;

    const newMarks = excelData.map(row => {
      const student = students.find(s => s.rollNumber === String(row.RollNo));
      if (!student) return null;

      return {
        studentId: student.id,
        subject,
        examType,
        marks: Number(row.Marks || 0),
        maxMarks: 100
      };
    }).filter(Boolean) as any[];

    addMarks(newMarks);
    alert('Academic records updated successfully!');
    setExcelData([]);
    setFileName(null);
  };

  const downloadTemplate = () => {
    const template = filteredStudents.map(s => ({
      RollNo: s.rollNumber,
      Name: s.name,
      Marks: ''
    }));
    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Marks Template");
    XLSX.writeFile(wb, `Trinity_${subject}_${examType}_Template.xlsx`);
  };

  return (
    <div className="space-y-8 md:space-y-12 pb-24 overflow-x-hidden">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-4">
           <div className="inline-flex items-center gap-2 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
              <FileSpreadsheet size={14} className="text-primary-emerald" />
              <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest leading-none">Result Management</span>
           </div>
           <h2 className="text-4xl font-black text-slate-900 tracking-tight">Academic Performance</h2>
           <p className="text-sm font-medium text-slate-500 italic">Bulk processing for examination scores and student rankings.</p>
        </div>
        
        <button 
          onClick={downloadTemplate}
          className="bg-white text-slate-900 px-8 py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-soft border border-slate-100 font-black text-xs uppercase tracking-widest hover:shadow-premium active-scale-98"
        >
          <Download size={18} className="text-primary-cobalt" />
          Download Template
        </button>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Configuration Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="premium-card p-10 space-y-10"
          >
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-2xl bg-blue-50 text-primary-cobalt flex items-center justify-center border border-blue-100">
                  <Settings2 size={24} />
               </div>
               <h3 className="text-xl font-black text-slate-900 tracking-tight">Configuration</h3>
            </div>
            
            <div className="space-y-8">
              {[
                { label: 'Academic Grade', value: selectedClass, setter: setSelectedClass, options: ['10', '11', '12'] },
                { label: 'Core Subject', value: subject, setter: setSubject, options: ['Mathematics', 'Science', 'English', 'Tamil'] },
                { label: 'Examination', value: examType, setter: setExamType, options: ['Quarterly', 'Half-Yearly', 'Annual'] }
              ].map((field) => (
                <div key={field.label} className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{field.label}</label>
                  <select 
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    className="w-full px-6 py-4 bg-ghost-white border-2 border-transparent focus:border-blue-500/20 focus:bg-white rounded-2xl outline-none font-bold text-slate-700 transition-all appearance-none"
                  >
                    {field.options.map(opt => <option key={opt} value={opt}>{field.label === 'Academic Grade' ? `Class ${opt}` : opt}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-900 p-10 rounded-[48px] shadow-2xl space-y-8 relative overflow-hidden"
          >
            <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-emerald-500 rounded-full blur-[80px] opacity-20" />
            <div className="relative z-10 space-y-8">
               <div className="flex items-center gap-4">
                 <div className="w-14 h-14 rounded-2xl bg-white/10 text-emerald-400 flex items-center justify-center backdrop-blur-md border border-white/10">
                    <FileUp size={28} />
                 </div>
                 <h3 className="text-xl font-black text-white tracking-tight">Excel Integration</h3>
               </div>
               
               <div className="relative group">
                 <input 
                   type="file" 
                   accept=".xlsx, .xls"
                   onChange={handleFileUpload}
                   className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                 />
                 <div className="w-full flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-700 group-hover:border-emerald-500/50 group-hover:bg-emerald-500/5 rounded-[32px] transition-all duration-500 text-center">
                    {isUploading ? (
                       <div className="w-10 h-10 border-4 border-slate-700 border-t-emerald-500 rounded-full animate-spin mb-4" />
                    ) : (
                       <FileUp size={48} className="text-slate-600 group-hover:text-emerald-400 transition-colors mb-4" />
                    )}
                    <span className="text-sm font-black text-slate-300 uppercase tracking-widest line-clamp-1">{fileName || 'Drop Spreadsheet'}</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase mt-2">Maximum 5MB • .XLSX</span>
                 </div>
               </div>

               {fileName && (
                  <button 
                    onClick={() => { setFileName(null); setExcelData([]); }}
                    className="w-full py-4 text-rose-400 text-[10px] font-black uppercase tracking-widest hover:text-rose-300 transition-all border border-rose-400/20 rounded-2xl active-scale-98"
                  >
                    Discard Current Stream
                  </button>
               )}
            </div>
          </motion.div>
        </aside>

        {/* Data Preview Registry */}
        <main className="lg:col-span-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="premium-card min-h-[600px] flex flex-col overflow-hidden"
          >
            <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row items-center justify-between gap-8 bg-ghost-white/50">
               <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">Registry Preview</h3>
                  <div className="flex items-center gap-2 mt-1">
                     <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{excelData.length} records found in stream</p>
                  </div>
               </div>
               <AnimatePresence>
                 {excelData.length > 0 && (
                   <motion.button 
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, x: 20 }}
                     onClick={handleProcessExcel}
                     className="bg-primary-emerald text-white px-10 py-5 rounded-[24px] flex items-center justify-center gap-4 transition-all shadow-premium font-black text-xs uppercase tracking-widest active-scale-98"
                   >
                     <CheckCircle2 size={20} />
                     Commit Registry
                   </motion.button>
                 )}
               </AnimatePresence>
            </div>
            
            <div className="flex-1 overflow-auto">
              <AnimatePresence mode="wait">
                {excelData.length > 0 ? (
                  <motion.table 
                    key="table"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="w-full text-left"
                  >
                    <thead>
                      <tr className="bg-slate-50/50 border-b border-slate-100">
                        <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Roll #</th>
                        <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Nominal Identifier</th>
                        <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Score</th>
                        <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Integrity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {excelData.map((row, idx) => {
                        const studentExists = students.some(s => s.rollNumber === String(row.RollNo));
                        return (
                          <motion.tr 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.03 }}
                            key={idx} 
                            className="group hover:bg-ghost-white transition-all"
                          >
                            <td className="px-10 py-6 text-sm font-black text-slate-400 tabular-nums">#{row.RollNo}</td>
                            <td className="px-10 py-6">
                              <span className="text-base font-black text-slate-900 underline decoration-blue-100 underline-offset-4">{row.Name}</span>
                            </td>
                            <td className="px-10 py-6 text-center">
                               <div className="inline-flex items-center gap-2 bg-ghost-white px-4 py-2 rounded-xl border border-slate-100">
                                  <span className={cn("text-lg font-black", Number(row.Marks) >= 40 ? "text-slate-900" : "text-rose-600")}>{row.Marks || 0}</span>
                               </div>
                            </td>
                            <td className="px-10 py-6 text-right">
                              {studentExists ? (
                                <div className="inline-flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                  <span className="text-[10px] font-black uppercase tracking-widest">Matched</span>
                                </div>
                              ) : (
                                <div className="inline-flex items-center gap-2 text-rose-600 bg-rose-50 px-3 py-1.5 rounded-lg border border-rose-100">
                                  <AlertCircle size={14} />
                                  <span className="text-[10px] font-black uppercase tracking-widest">Unrecognized</span>
                                </div>
                              )}
                            </td>
                          </motion.tr>
                        );
                      })}
                    </tbody>
                  </motion.table>
                ) : (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-[500px] flex flex-col items-center justify-center p-20 text-center space-y-8"
                  >
                    <div className="w-24 h-24 bg-ghost-white rounded-[32px] flex items-center justify-center text-slate-200 border-2 border-dashed border-slate-200">
                      <TableIcon size={48} />
                    </div>
                    <div>
                      <h4 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">Awaiting Data Stream</h4>
                      <p className="text-slate-500 max-w-sm mx-auto font-medium mt-3 leading-relaxed">
                        Populate our academic template and drop the file into the integration zone to begin automated processing.
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-primary-cobalt bg-blue-50 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] border border-blue-100 active-scale-98 cursor-pointer">
                       <span>Secure Channel Open</span>
                       <ArrowRight size={14} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default MarksEntry;
