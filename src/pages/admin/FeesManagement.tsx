import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { Search, Filter, Wallet, CheckCircle2, Clock, ArrowRight, GraduationCap, Calendar, CreditCard, Receipt, TrendingUp, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../../utils';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils';

const FeesManagement: React.FC = () => {
  const { students, fees, updateFeeStatus } = useSchool();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Paid' | 'Pending'>('All');

  const filteredFees = fees.filter(f => {
    const student = students.find(s => s.id === f.studentId);
    const matchesSearch = student?.name.toLowerCase().includes(searchTerm.toLowerCase()) || student?.rollNumber.includes(searchTerm);
    const matchesStatus = statusFilter === 'All' || f.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).map(f => ({
    ...f,
    student: students.find(s => s.id === f.studentId)
  }));

  const stats = [
    { label: 'Total Expected', value: fees.reduce((acc, f) => acc + f.amount, 0), icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
    { label: 'Total Collected', value: fees.filter(f => f.status === 'Paid').reduce((acc, f) => acc + f.amount, 0), icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
    { label: 'Total Outstanding', value: fees.filter(f => f.status === 'Pending').reduce((acc, f) => acc + f.amount, 0), icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' },
  ];

  return (
    <div className="space-y-8 md:space-y-12 pb-24 font-['Outfit'] overflow-x-hidden">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-4 md:text-left text-center">
           <div className="inline-flex items-center gap-2 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
              <Wallet size={14} className="text-purple-600" />
              <span className="text-[10px] font-black text-purple-700 uppercase tracking-widest leading-none">Collections Node</span>
           </div>
           <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">Financial Registry</h2>
           <p className="text-xs md:text-sm font-medium text-slate-500 italic">Automated ledger for academic sessions and scholarship tracking.</p>
        </div>
        
        <button 
          className="w-full md:w-auto bg-slate-900 text-white px-8 py-4 rounded-[20px] flex items-center justify-center gap-4 transition-all shadow-premium font-black text-xs uppercase tracking-widest hover:bg-slate-800 active-scale-98 min-h-[48px]"
        >
          <CreditCard size={18} className="text-amber-400" />
          Generate Invoice
        </button>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8">
        {stats.map((stat, idx) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={cn("premium-card p-5 md:p-10 flex items-center gap-4 md:gap-6", "border-b-4", stat.border)}
          >
            <div className={cn(stat.bg, stat.color, "w-14 h-14 md:w-16 md:h-16 rounded-[24px] flex items-center justify-center shadow-sm border shrink-0", stat.border)}>
              <stat.icon size={24} className="md:w-7 md:h-7" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2 md:mb-3">{stat.label}</p>
              <p className="text-2xl md:text-3xl font-black text-slate-900 tabular-nums leading-none">{formatCurrency(stat.value)}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Global Filter Bar */}
      <section className="flex flex-col md:flex-row gap-6">
         <div className="flex-1 relative group bg-white p-2 rounded-[24px] shadow-soft border border-slate-100 flex items-center">
            <div className="pl-4 pr-2">
               <Search size={20} className="text-slate-400" />
            </div>
            <input 
              placeholder="Query by payer or roll reference..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none py-4 px-2 font-bold text-slate-900 text-sm"
            />
         </div>
         
         <div className="flex flex-col md:flex-row gap-4">
            <div className="bg-white p-2 rounded-[24px] shadow-soft border border-slate-100 flex gap-1 md:gap-2">
               {['All', 'Paid', 'Pending'].map(status => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status as any)}
                    className={cn(
                      "flex-1 px-4 md:px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all active-scale-95 min-h-[44px]",
                      statusFilter === status 
                        ? "bg-purple-600 text-white shadow-soft" 
                        : "text-slate-400 hover:text-slate-600"
                    )}
                  >
                    {status}
                  </button>
               ))}
            </div>
            <button className="hidden md:flex px-8 py-4 bg-white text-slate-400 rounded-[24px] items-center gap-3 font-black text-[10px] uppercase tracking-widest border border-slate-100 active-scale-95 min-h-[44px]">
               <Filter size={18} />
            </button>
         </div>
      </section>

      {/* Ledger Registry */}
      <section className="premium-card overflow-hidden">
         <div className="bg-ghost-white/50 border-b border-slate-50 p-6 md:p-10">
            <h3 className="text-lg md:text-xl font-black text-slate-900 tracking-tight leading-none text-center md:text-left">Collection Stream</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2 text-center md:text-left">{filteredFees.length} entries registered</p>
         </div>
         
         {/* Desktop Table View */}
         <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
               <thead>
                 <tr className="border-b border-slate-50">
                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Payer Identity</th>
                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Quantum & Source</th>
                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Protocol Status</th>
                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Terminal</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                  {filteredFees.map((fee) => (
                    <tr key={fee.id} className="group hover:bg-ghost-white transition-all">
                       <td className="px-10 py-8">
                          <div className="flex items-center gap-5">
                             <div className="w-14 h-14 rounded-2xl bg-white text-purple-600 border border-slate-100 flex items-center justify-center font-black text-xl shadow-sm group-hover:bg-purple-600 group-hover:text-white transition-all">
                                {fee.student?.name.charAt(0)}
                             </div>
                             <div>
                                <p className="text-base font-black text-slate-900 leading-tight mb-1">{fee.student?.name}</p>
                                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                   <span>Grade {fee.student?.class}</span>
                                   <span className="w-1 h-1 rounded-full bg-slate-200" />
                                   <span>ID: {fee.student?.rollNumber}</span>
                                </div>
                             </div>
                          </div>
                       </td>
                       <td className="px-10 py-8">
                          <div className="space-y-1">
                             <div className="flex items-center gap-3 font-black text-xl text-slate-900 tabular-nums">{formatCurrency(fee.amount)}</div>
                             <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Due: {fee.dueDate}</div>
                          </div>
                       </td>
                       <td className="px-10 py-8 text-center">
                          <span className={cn(
                            "inline-flex items-center gap-2 px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border",
                            fee.status === 'Paid' ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-rose-50 text-rose-700 border-rose-100"
                          )}>
                            {fee.status}
                          </span>
                       </td>
                       <td className="px-10 py-8 text-right">
                          <button onClick={() => updateFeeStatus(fee.id, fee.status === 'Paid' ? 'Pending' : 'Paid')} className="p-3 bg-white text-slate-400 hover:text-purple-600 rounded-xl border border-slate-100 active-scale-90 shadow-soft min-h-[44px]">
                             <Receipt size={18} />
                          </button>
                       </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>

         {/* Mobile Card View */}
         <div className="md:hidden divide-y divide-slate-100 px-4">
            {filteredFees.map((fee) => (
               <div key={fee.id} className="py-6 flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center font-black text-lg">
                           {fee.student?.name.charAt(0)}
                        </div>
                        <div>
                           <p className="text-sm font-black text-slate-900 leading-tight">{fee.student?.name}</p>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">ID: {fee.student?.rollNumber}</p>
                        </div>
                     </div>
                     <span className={cn(
                        "px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border",
                        fee.status === 'Paid' ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-rose-50 text-rose-700 border-rose-100"
                     )}>
                        {fee.status}
                     </span>
                  </div>
                  
                  <div className="bg-ghost-white/50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                     <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Quantum</p>
                        <p className="text-lg font-black text-slate-900 tabular-nums leading-none">{formatCurrency(fee.amount)}</p>
                     </div>
                     <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1 text-right">Due Date</p>
                        <p className="text-xs font-bold text-slate-600 text-right">{fee.dueDate}</p>
                     </div>
                  </div>

                  <button 
                    onClick={() => updateFeeStatus(fee.id, fee.status === 'Paid' ? 'Pending' : 'Paid')}
                    className={cn(
                       "w-full py-4 rounded-xl text-[10px] font-black uppercase tracking-widest active-scale-95 transition-all shadow-sm min-h-[44px]",
                       fee.status === 'Paid' ? "bg-white text-rose-600 border border-rose-100" : "bg-slate-900 text-white"
                    )}
                  >
                     {fee.status === 'Paid' ? 'Revoke Status' : 'Authorize Credit'}
                  </button>
               </div>
            ))}
         </div>
         
         {filteredFees.length === 0 && (
            <div className="p-16 md:p-24 text-center space-y-6">
               <div className="w-20 h-20 md:w-24 md:h-24 bg-ghost-white rounded-full flex items-center justify-center mx-auto text-slate-200 border-2 border-dashed border-slate-200">
                  <Wallet size={40} className="md:w-12 md:h-12" />
               </div>
               <h4 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-none">Ledger Quiet</h4>
               <button 
                 onClick={() => { setSearchTerm(''); setStatusFilter('All'); }}
                 className="flex mx-auto items-center gap-3 text-purple-600 bg-purple-50 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-purple-100"
               >
                  Reset Ledger
               </button>
            </div>
         )}
      </section>
    </div>
  );
};

export default FeesManagement;
