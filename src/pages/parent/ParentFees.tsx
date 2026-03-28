import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { Wallet, CheckCircle2, Clock, CreditCard, Download, ArrowRight, ShieldCheck, HelpCircle, Receipt } from 'lucide-react';
import { formatCurrency } from '../../utils';
import { motion } from 'motion/react';
import { cn } from '../../utils';

const ParentFees: React.FC = () => {
  const { user } = useAuth();
  const { students, fees } = useSchool();
  const child = students.find(s => s.id === user?.studentId);
  const childFees = fees.filter(f => f.studentId === child?.id);

  const pendingTotal = childFees.filter(f => f.status === 'Pending').reduce((acc, f) => acc + f.amount, 0);
  const paidTotal = childFees.filter(f => f.status === 'Paid').reduce((acc, f) => acc + f.amount, 0);

  const stats = [
    { label: 'Pending Dues', value: pendingTotal, icon: Clock, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' },
    { label: 'Settled Amount', value: paidTotal, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
  ];

  return (
    <div className="space-y-8 md:space-y-10 pb-24 font-['Outfit'] overflow-x-hidden">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:text-left text-center">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">Financial Center</h2>
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Billing For:</span>
            <span className="bg-purple-50 text-purple-700 border border-purple-100 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{child?.name}</span>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4">
           <div className="bg-white p-3 md:p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
              <ShieldCheck className="text-emerald-500" size={18} />
              <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Secure Gateway</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {stats.map((stat, idx) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={cn(
              "p-6 md:p-10 rounded-[28px] md:rounded-[40px] border-2 shadow-sm flex items-center gap-6 md:gap-8 group hover:shadow-2xl transition-all duration-500",
              stat.bg, stat.border
            )}
          >
            <div className="bg-white p-4 md:p-5 rounded-2xl md:rounded-3xl shadow-lg group-hover:scale-110 transition-transform duration-500 shrink-0">
               <stat.icon size={24} className={cn(stat.color, "md:w-8 md:h-8")} />
            </div>
            <div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1 leading-none">{stat.label}</p>
               <p className="text-2xl md:text-4xl font-black text-slate-900 tabular-nums leading-none">{formatCurrency(stat.value)}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-[32px] md:rounded-[48px] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 md:p-10 border-b border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6 bg-slate-50/30 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4">
             <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-200 shrink-0">
                <Receipt size={24} />
             </div>
             <div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-none mb-1">Billing Manifest</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">2023-24 History</p>
             </div>
          </div>
          <button className="w-full md:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-[20px] text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-premium min-h-[48px]">
            <Download size={16} />
            Download Report
          </button>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Bill Narrative</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Maturity Date</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Evaluation</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Fulfillment</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Execution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {childFees.map((fee, idx) => (
                <tr key={fee.id} className="group hover:bg-slate-50/80 transition-all">
                  <td className="px-10 py-8">
                     <div className="flex flex-col">
                        <span className="text-base font-black text-slate-900 uppercase tracking-tight">{fee.type} ASSESSMENT</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">INV-2026-00{idx+1}</span>
                     </div>
                  </td>
                  <td className="px-10 py-8 text-sm font-bold text-slate-600 uppercase tabular-nums">{fee.dueDate}</td>
                  <td className="px-10 py-8 text-xl font-black text-slate-900 tabular-nums">{formatCurrency(fee.amount)}</td>
                  <td className="px-10 py-8">
                    <span className={cn(
                      "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border-2",
                      fee.status === 'Paid' 
                        ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                        : "bg-rose-50 text-rose-700 border-rose-100"
                    )}>
                      {fee.status}
                    </span>
                  </td>
                  <td className="px-10 py-8 text-right">
                    <button className="p-3 bg-white text-slate-400 hover:text-purple-600 rounded-xl border border-slate-100 active-scale-90 shadow-soft min-h-[44px]">
                       <Download size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-slate-100 px-4">
          {childFees.map((fee, idx) => (
            <div key={fee.id} className="py-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-black text-slate-900 leading-tight">{fee.type} Assessment</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">INV-2026-00{idx+1}</p>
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
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Amount</p>
                  <p className="text-lg font-black text-slate-900 tabular-nums leading-none">{formatCurrency(fee.amount)}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1 text-right">Due Date</p>
                  <p className="text-xs font-bold text-slate-600 text-right">{fee.dueDate}</p>
                </div>
              </div>
              {fee.status === 'Pending' ? (
                <button className="w-full py-4 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest min-h-[44px] flex items-center justify-center gap-3">
                  <CreditCard size={14} />
                  Execute Payment
                </button>
              ) : (
                <button className="w-full py-4 bg-white text-slate-400 border border-slate-100 rounded-xl text-[10px] font-black uppercase tracking-widest min-h-[44px] flex items-center justify-center gap-3">
                  <Download size={14} />
                  Download Receipt
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 rounded-[32px] md:rounded-[64px] p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 overflow-hidden relative group">
        <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-blue-600 rounded-full blur-[150px] opacity-20 group-hover:scale-125 transition-transform duration-1000" />
        <div className="relative z-10 space-y-4 md:space-y-6 max-w-xl text-center md:text-left">
           <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
              <HelpCircle className="text-blue-400" size={14} />
              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest">Financial Concierge</span>
           </div>
           <h3 className="text-2xl md:text-4xl font-black tracking-tight leading-tight">Need Account Support?</h3>
           <p className="text-xs md:text-sm text-slate-400 font-medium leading-relaxed">Our billing department can assist with installment plans, scholarships, or transaction queries.</p>
           <div className="flex flex-col md:flex-row gap-3 md:gap-4 pt-2 md:pt-4">
              <button className="w-full md:w-auto bg-white text-slate-900 px-8 py-4 rounded-[20px] font-black text-[10px] uppercase tracking-widest hover:bg-blue-50 transition-all min-h-[44px]">
                Connect with Accounts
              </button>
              <button className="w-full md:w-auto bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-[20px] font-black text-[10px] uppercase tracking-widest border border-white/10 transition-all flex items-center justify-center gap-3 min-h-[44px]">
                Knowledge Base
                <ArrowRight size={14} />
              </button>
           </div>
        </div>
        <div className="relative z-10 hidden lg:block">
           <div className="w-48 h-48 bg-white/5 rounded-[48px] border-2 border-dashed border-white/20 flex items-center justify-center p-8 group-hover:rotate-12 transition-transform duration-700">
              <Wallet size={80} className="text-blue-500 opacity-50" />
           </div>
        </div>
      </div>
    </div>
  );
};

export default ParentFees;
