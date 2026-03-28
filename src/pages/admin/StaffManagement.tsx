import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { Plus, Search, Edit2, Trash2, Filter, X, User, Phone, Mail, Briefcase, Building2, Calendar, ArrowRight } from 'lucide-react';
import { Staff } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils';

const StaffManagement: React.FC = () => {
  const { staff, addStaff, updateStaff, deleteStaff } = useSchool();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);

  const filteredStaff = staff.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.designation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [formData, setFormData] = useState<Omit<Staff, 'id'>>({
    name: '',
    email: '',
    designation: '',
    department: '',
    phone: '',
  });

  const handleOpenAdd = () => {
    setEditingStaff(null);
    setFormData({
      name: '',
      email: '',
      designation: '',
      department: '',
      phone: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (member: Staff) => {
    setEditingStaff(member);
    setFormData(member);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStaff) {
      updateStaff({ ...formData, id: editingStaff.id });
    } else {
      addStaff(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8 md:space-y-12 pb-24 font-['Outfit'] overflow-x-hidden">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:text-left text-center">
        <div className="space-y-4">
           <div className="inline-flex items-center gap-2 bg-purple-50 px-3 py-1 rounded-full border border-purple-100 mx-auto md:mx-0">
              <Briefcase size={14} className="text-purple-600" />
              <span className="text-[10px] font-black text-purple-700 uppercase tracking-widest leading-none">Faculty Registry</span>
           </div>
           <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">Staff Directory</h2>
           <p className="text-xs md:text-sm font-medium text-slate-500">Global roster of academic and administrative personnel.</p>
        </div>
        
        <button 
          onClick={handleOpenAdd}
          className="w-full md:w-auto bg-slate-900 text-white px-10 py-5 rounded-[24px] flex items-center justify-center gap-4 transition-all shadow-premium font-black text-xs uppercase tracking-widest hover:bg-slate-800 active-scale-98 min-h-[48px]"
        >
          <Plus size={20} className="text-purple-400" />
          Onboard Personnel
        </button>
      </section>

      {/* Search & Filters */}
      <section className="flex flex-col md:flex-row gap-6">
         <div className="flex-1 relative group bg-white p-2 rounded-[24px] shadow-soft border border-slate-100 flex items-center">
            <div className="pl-4 pr-2">
               <Search size={20} className="text-slate-400" />
            </div>
            <input 
              placeholder="Search by name, department, or expertise..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none py-4 px-2 font-bold text-slate-900 text-sm"
            />
         </div>
         <button className="w-full md:w-auto px-8 py-4 bg-white text-slate-400 rounded-2xl flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-widest border border-slate-100 active-scale-95 transition-all min-h-[44px]">
            <Filter size={18} />
            Advanced Refinement
         </button>
      </section>

      {/* Staff Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredStaff.map((member) => (
            <motion.div
              layout
              key={member.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="premium-card p-6 md:p-10 flex flex-col gap-6 md:gap-8 group hover:shadow-premium transition-all duration-500"
            >
              <div className="flex items-start justify-between">
                 <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-[24px] bg-ghost-white border border-slate-100 flex items-center justify-center font-black text-2xl text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all duration-500 shadow-sm">
                       {member.name.charAt(0)}
                    </div>
                    <div>
                       <h4 className="text-xl font-black text-slate-900 leading-tight">{member.name}</h4>
                       <p className="text-[10px] font-black text-slate-400 uppercase mt-1 tracking-widest">FAC-ID: {member.id.substring(0, 6).toUpperCase()}</p>
                    </div>
                 </div>
              </div>

              <div className="space-y-4 bg-ghost-white/50 p-6 rounded-3xl border border-slate-50">
                 <div className="flex items-center gap-3 text-slate-600">
                    <div className="p-2 bg-purple-100 rounded-lg">
                       <Briefcase size={16} className="text-purple-600" />
                    </div>
                    <span className="text-sm font-black tracking-tight">{member.designation}</span>
                 </div>
                 <div className="flex items-center gap-3 text-slate-600">
                    <div className="p-2 bg-blue-100 rounded-lg">
                       <Building2 size={16} className="text-blue-600" />
                    </div>
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{member.department}</span>
                 </div>
                 <div className="flex items-center gap-3 text-slate-600">
                    <div className="p-2 bg-emerald-100 rounded-lg">
                       <Phone size={16} className="text-emerald-600" />
                    </div>
                    <span className="text-sm font-bold">{member.phone}</span>
                 </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                 <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleOpenEdit(member)}
                      className="p-3 bg-white text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all active-scale-90 border border-slate-100"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => deleteStaff(member.id)}
                      className="p-3 bg-white text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all active-scale-90 border border-slate-100"
                    >
                      <Trash2 size={18} />
                    </button>
                 </div>
                 <div className="flex items-center gap-2 text-[10px] font-black text-purple-600 uppercase tracking-widest">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Active Duty
                 </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredStaff.length === 0 && (
           <div className="col-span-full py-24 text-center space-y-6">
              <div className="w-24 h-24 bg-ghost-white rounded-[40px] flex items-center justify-center mx-auto text-slate-200 border-2 border-dashed border-slate-200">
                 <User size={48} />
              </div>
              <div>
                 <h4 className="text-2xl font-black text-slate-900 tracking-tight">Personnel Not Found</h4>
                 <p className="text-slate-500 max-w-xs mx-auto font-medium mt-2 leading-relaxed">Adjust your filters to view the full faculty list.</p>
              </div>
           </div>
        )}
      </section>

      {/* Staff Modal */}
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
                <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-purple-600 rounded-full blur-[120px] opacity-20" />
                <div className="relative z-10 flex items-center justify-between text-white">
                  <div>
                    <h3 className="text-xl md:text-3xl font-black tracking-tight">{editingStaff ? 'Modify Profile' : 'Staff Onboarding'}</h3>
                    <p className="text-slate-400 mt-1 md:mt-2 font-bold uppercase tracking-widest text-[8px] md:text-[10px]">Academic & Administrative Services</p>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="bg-white/10 hover:bg-white/20 p-3 md:p-4 rounded-xl md:rounded-2xl transition-all active-scale-90 min-h-[44px]">
                    <X size={20} className="md:w-6 md:h-6" />
                  </button>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-h-[70vh] overflow-y-auto scrollbar-none">
                <div className="space-y-8">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Official Full Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          placeholder="Johnathan Stewart"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full px-12 py-4 bg-ghost-white border-2 border-transparent focus:border-purple-500/20 focus:bg-white rounded-2xl outline-none transition-all font-bold text-slate-900"
                        />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Institutional Email</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          type="email"
                          placeholder="johnathan.s@trinity.edu"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full px-12 py-4 bg-ghost-white border-2 border-transparent focus:border-purple-500/20 focus:bg-white rounded-2xl outline-none transition-all font-bold text-slate-900"
                        />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Secure Contact</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          placeholder="+91 90000 00000"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full px-12 py-4 bg-ghost-white border-2 border-transparent focus:border-purple-500/20 focus:bg-white rounded-2xl outline-none transition-all font-bold text-slate-900"
                        />
                      </div>
                   </div>
                </div>

                <div className="space-y-8">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Professional Designation</label>
                      <div className="relative">
                        <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          placeholder="Senior Dean / Lead Faculty"
                          value={formData.designation}
                          onChange={(e) => setFormData({...formData, designation: e.target.value})}
                          className="w-full px-12 py-4 bg-ghost-white border-2 border-transparent focus:border-purple-500/20 focus:bg-white rounded-2xl outline-none transition-all font-bold text-slate-900"
                        />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Department Oversight</label>
                      <div className="relative">
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          placeholder="Science & Technology Dept."
                          value={formData.department}
                          onChange={(e) => setFormData({...formData, department: e.target.value})}
                          className="w-full px-12 py-4 bg-ghost-white border-2 border-transparent focus:border-purple-500/20 focus:bg-white rounded-2xl outline-none transition-all font-bold text-slate-900"
                        />
                      </div>
                   </div>
                   <div className="p-6 bg-purple-50 rounded-3xl border border-purple-100 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center">
                         <Calendar size={20} />
                      </div>
                      <div>
                         <p className="text-[10px] font-black text-purple-700 uppercase tracking-widest leading-none">Access Node</p>
                         <p className="text-sm font-bold text-slate-600 mt-1">Granted upon confirmation</p>
                      </div>
                   </div>
                </div>

                <div className="md:col-span-2 pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-end gap-4">
                   <button 
                     type="button"
                     onClick={() => setIsModalOpen(false)}
                     className="px-10 py-5 bg-white text-slate-400 font-black text-[10px] uppercase tracking-widest rounded-[20px] border border-slate-100 active-scale-95 hover:bg-slate-50 transition-all"
                   >
                     Annul Registry
                   </button>
                   <button 
                     type="submit"
                     className="px-12 py-5 bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest rounded-[20px] shadow-premium active-scale-95 hover:bg-purple-600 transition-all"
                   >
                     {editingStaff ? 'Update Deployment' : 'Complete Entry'}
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

export default StaffManagement;
