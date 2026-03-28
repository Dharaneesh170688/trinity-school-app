import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit2, Trash2, Filter, X, User, Phone, Mail, GraduationCap, MapPin, Calendar, TrendingUp, ArrowRight } from 'lucide-react';
import { Student } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils';

const StudentManagement: React.FC = () => {
  const { students, addStudent, updateStudent, deleteStudent } = useSchool();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [selectedClass, setSelectedClass] = useState<string>('All');

  const classes = ['All', '10', '11', '12'];

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.rollNumber.includes(searchTerm);
    const matchesClass = selectedClass === 'All' || s.class === selectedClass;
    return matchesSearch && matchesClass;
  });

  const [formData, setFormData] = useState<Omit<Student, 'id'>>({
    name: '',
    rollNumber: '',
    class: '',
    section: '',
    parentEmail: '',
    gender: 'Male',
    dob: '',
    address: '',
    phone: '',
  });

  const handleOpenAdd = () => {
    setEditingStudent(null);
    setFormData({
      name: '',
      rollNumber: '',
      class: '',
      section: '',
      parentEmail: '',
      gender: 'Male',
      dob: '',
      address: '',
      phone: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (student: Student) => {
    setEditingStudent(student);
    setFormData(student);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStudent) {
      updateStudent({ ...formData, id: editingStudent.id });
    } else {
      addStudent(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8 md:space-y-12 pb-24 font-['Outfit'] overflow-x-hidden">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:text-left text-center">
        <div className="space-y-4">
           <div className="inline-flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              <User size={14} className="text-primary-cobalt" />
              <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest leading-none">Member Registry</span>
           </div>
           <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">Student Directory</h2>
           <p className="text-xs md:text-sm font-medium text-slate-500">Manage enrollment for the <span className="text-slate-900 font-bold">2023-24 Session</span>.</p>
        </div>
        
        <button 
          onClick={handleOpenAdd}
          className="w-full md:w-auto bg-slate-900 text-white px-10 py-5 rounded-[24px] flex items-center justify-center gap-4 transition-all shadow-premium font-black text-xs uppercase tracking-widest hover:bg-slate-800 active-scale-98 min-h-[48px]"
        >
          <Plus size={20} className="text-blue-400" />
          Enroll Student
        </button>
      </section>

      {/* Filters & Search */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row gap-6">
           <div className="flex-1 relative group bg-white p-2 rounded-[24px] shadow-soft border border-slate-100 flex items-center">
              <div className="pl-4 pr-2">
                 <Search size={20} className="text-slate-400" />
              </div>
              <input 
                placeholder="Search by name, ID or guardian details..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none py-4 px-2 font-bold text-slate-900"
              />
           </div>
           
           <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
              {classes.map(c => (
                <button
                  key={c}
                  onClick={() => setSelectedClass(c)}
                  className={cn(
                    "whitespace-nowrap px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border-2 active-scale-98",
                    selectedClass === c 
                      ? "bg-blue-50 border-primary-cobalt text-primary-cobalt shadow-soft" 
                      : "bg-white border-slate-100 text-slate-400 hover:border-slate-300"
                  )}
                >
                  {c === 'All' ? 'All Classes' : `Class ${c}`}
                </button>
              ))}
           </div>
        </div>
      </section>

      {/* Student Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredStudents.map((student) => (
            <motion.div
              layout
              key={student.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="premium-card p-6 md:p-10 flex flex-col gap-6 md:gap-8 group hover:shadow-premium transition-all duration-500"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-5">
                   <div className="w-16 h-16 rounded-[24px] bg-ghost-white border border-slate-100 flex items-center justify-center font-black text-2xl text-primary-cobalt group-hover:bg-primary-cobalt group-hover:text-white transition-all duration-500 shadow-sm">
                      {student.name.charAt(0)}
                   </div>
                   <div>
                      <h4 className="text-xl font-black text-slate-900 leading-tight">{student.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ID: {student.rollNumber}</span>
                         <div className={cn("w-1.5 h-1.5 rounded-full", student.gender === 'Male' ? "bg-blue-400" : "bg-pink-400")} />
                      </div>
                   </div>
                </div>
              </div>

              <div className="space-y-4 bg-ghost-white/50 p-6 rounded-3xl border border-slate-50">
                 <div className="flex items-center gap-3 text-slate-600">
                    <GraduationCap size={18} className="text-slate-400" />
                    <span className="text-sm font-black tracking-tight">Grade {student.class} — {student.section}</span>
                 </div>
                 <div className="flex items-center gap-3 text-slate-600">
                    <Mail size={18} className="text-primary-cobalt/60" />
                    <span className="text-sm font-bold truncate">{student.parentEmail}</span>
                 </div>
                 <div className="flex items-center gap-3 text-slate-600">
                    <Phone size={18} className="text-primary-emerald/60" />
                    <span className="text-sm font-bold">{student.phone}</span>
                 </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleOpenEdit(student)}
                      className="p-3 md:p-4 bg-white text-slate-400 hover:text-primary-cobalt hover:bg-blue-50 rounded-xl transition-all active-scale-90 border border-slate-100 min-h-[44px] min-w-[44px] flex items-center justify-center"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => deleteStudent(student.id)}
                      className="p-3 md:p-4 bg-white text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all active-scale-90 border border-slate-100 min-h-[44px] min-w-[44px] flex items-center justify-center"
                    >
                      <Trash2 size={18} />
                    </button>
                 </div>
                 <Link 
                   to="/admin/academic"
                   className="flex items-center gap-2 text-[10px] font-black text-primary-cobalt uppercase tracking-widest hover:translate-x-1 transition-transform"
                 >
                   View Insight
                   <ArrowRight size={14} />
                 </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredStudents.length === 0 && (
          <div className="col-span-full py-24 text-center space-y-6">
            <div className="w-24 h-24 bg-ghost-white rounded-[40px] flex items-center justify-center mx-auto text-slate-200 border-2 border-dashed border-slate-200">
               <User size={48} />
            </div>
            <div>
               <h4 className="text-2xl font-black text-slate-900 tracking-tight">No Profiles Found</h4>
               <p className="text-slate-500 max-w-xs mx-auto font-medium mt-2 leading-relaxed">Refine your search parameters to locate the student profile.</p>
            </div>
          </div>
        )}
      </section>

      {/* Enrollment Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-[100] p-4 md:p-10 overflow-y-auto bg-slate-900/40 backdrop-blur-xl">
             <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-[32px] md:rounded-[48px] w-full max-w-4xl shadow-2xl border border-white/20 overflow-hidden"
            >
              <div className="bg-slate-900 px-6 md:px-10 py-8 md:py-12 relative">
                <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-blue-600 rounded-full blur-[120px] opacity-20" />
                <div className="relative z-10 flex items-center justify-between text-white">
                  <div>
                    <h3 className="text-xl md:text-3xl font-black tracking-tight">{editingStudent ? 'Update Entity' : 'New Enrollment'}</h3>
                    <p className="text-slate-400 mt-1 md:mt-2 font-bold uppercase tracking-widest text-[8px] md:text-[10px]">Academic Directory 2023-24</p>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="bg-white/10 hover:bg-white/20 p-3 md:p-4 rounded-xl md:rounded-2xl transition-all active-scale-90 min-h-[44px]">
                    <X size={20} className="md:w-6 md:h-6" />
                  </button>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 max-h-[70vh] overflow-y-auto scrollbar-none">
                <div className="md:col-span-2 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Identity Name</label>
                       <input 
                         required
                         placeholder="Alice Smith"
                         value={formData.name}
                         onChange={(e) => setFormData({...formData, name: e.target.value})}
                         className="w-full px-6 py-4 bg-ghost-white border-2 border-transparent focus:border-blue-500/20 focus:bg-white rounded-2xl outline-none font-bold text-slate-900 transition-all"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Registry Code</label>
                       <input 
                         required
                         placeholder="TR-101"
                         value={formData.rollNumber}
                         onChange={(e) => setFormData({...formData, rollNumber: e.target.value})}
                         className="w-full px-6 py-4 bg-ghost-white border-2 border-transparent focus:border-blue-500/20 focus:bg-white rounded-2xl outline-none font-bold text-slate-900 transition-all"
                       />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Grade Class</label>
                       <input 
                         required
                         placeholder="e.g. 10"
                         value={formData.class}
                         onChange={(e) => setFormData({...formData, class: e.target.value})}
                         className="w-full px-6 py-4 bg-ghost-white border-2 border-transparent focus:border-blue-500/20 focus:bg-white rounded-2xl outline-none font-bold text-slate-900 transition-all"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Section Branch</label>
                       <input 
                         required
                         placeholder="e.g. A"
                         value={formData.section}
                         onChange={(e) => setFormData({...formData, section: e.target.value})}
                         className="w-full px-6 py-4 bg-ghost-white border-2 border-transparent focus:border-blue-500/20 focus:bg-white rounded-2xl outline-none font-bold text-slate-900 transition-all"
                       />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Parental Gateway (Email)</label>
                       <input 
                         required
                         type="email"
                         placeholder="guardian@example.com"
                         value={formData.parentEmail}
                         onChange={(e) => setFormData({...formData, parentEmail: e.target.value})}
                         className="w-full px-6 py-4 bg-ghost-white border-2 border-transparent focus:border-blue-500/20 focus:bg-white rounded-2xl outline-none font-bold text-slate-900 transition-all"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Emergency Phone</label>
                       <input 
                         required
                         placeholder="+91 9876543210"
                         value={formData.phone}
                         onChange={(e) => setFormData({...formData, phone: e.target.value})}
                         className="w-full px-6 py-4 bg-ghost-white border-2 border-transparent focus:border-blue-500/20 focus:bg-white rounded-2xl outline-none font-bold text-slate-900 transition-all"
                       />
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Gender Identification</label>
                      <div className="flex gap-2">
                        {['Male', 'Female'].map(g => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setFormData({...formData, gender: g as 'Male' | 'Female'})}
                            className={cn(
                              "flex-1 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border-2 transition-all active-scale-95",
                              formData.gender === g 
                                ? "bg-slate-900 border-slate-900 text-white shadow-soft" 
                                : "bg-white border-slate-100 text-slate-400"
                            )}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Birth Timeline</label>
                      <input 
                        required
                        type="date"
                        value={formData.dob}
                        onChange={(e) => setFormData({...formData, dob: e.target.value})}
                        className="w-full px-6 py-4 bg-ghost-white border-2 border-transparent focus:border-blue-500/20 rounded-2xl outline-none font-bold text-slate-900 transition-all"
                      />
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Residential Coordinates</label>
                      <textarea 
                        required
                        placeholder="Street, District..."
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                        className="w-full px-6 py-4 bg-ghost-white border-2 border-transparent focus:border-blue-500/20 rounded-2xl outline-none font-bold text-slate-900 h-28 resize-none transition-all"
                      />
                   </div>
                </div>

                <div className="md:col-span-3 pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-end gap-4">
                   <button 
                     type="button"
                     onClick={() => setIsModalOpen(false)}
                     className="px-10 py-5 bg-white text-slate-400 font-black text-[10px] uppercase tracking-widest rounded-[20px] border border-slate-100 active-scale-95 hover:bg-slate-50 transition-all"
                   >
                     Discard Changes
                   </button>
                   <button 
                     type="submit"
                     className="px-12 py-5 bg-primary-cobalt text-white font-black text-[10px] uppercase tracking-widest rounded-[20px] shadow-premium active-scale-95 hover:bg-slate-900 transition-all"
                   >
                     {editingStudent ? 'Commit Modifications' : 'Finalize Enrollment'}
                   </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudentManagement;
