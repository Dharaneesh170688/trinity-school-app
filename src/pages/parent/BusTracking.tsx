import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import { 
  Bus as BusIcon, 
  MapPin, 
  Navigation, 
  Clock, 
  Phone, 
  ShieldCheck, 
  Compass, 
  Zap, 
  ArrowRight,
  Sparkles,
  Search,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils';

const BusTracking: React.FC = () => {
  const { user } = useAuth();
  const { students, busLocation } = useSchool();
  const child = students.find(s => s.id === user?.studentId);

  // Home and School coordinates for mapping simulation
  const markers = [
    { id: 'home', label: 'Residence Hub', icon: MapPin, color: 'text-rose-600', bg: 'bg-rose-50', pos: { top: '25%', left: '25%' } },
    { id: 'school', label: 'Trinity Campus', icon: Navigation, color: 'text-primary-emerald', bg: 'bg-emerald-50', pos: { bottom: '25%', right: '25%' } },
  ];

  return (
    <div className="space-y-8 md:space-y-12 pb-24 overflow-x-hidden">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-4">
           <div className="inline-flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              <Sparkles size={14} className="text-primary-cobalt" />
              <span className="text-[10px] font-black text-primary-cobalt uppercase tracking-widest leading-none">Fleet Intelligence</span>
           </div>
           <h2 className="text-4xl font-black text-slate-900 tracking-tight">Real-time Transit Hub</h2>
           <p className="text-sm font-medium text-slate-500">Encrypted live monitoring of school transport logistics and safety protocols.</p>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="bg-white p-2 rounded-[24px] shadow-soft border border-slate-100 flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-[20px] bg-ghost-white text-slate-400 flex items-center justify-center group-hover:bg-primary-cobalt group-hover:text-white transition-all duration-500">
                 <Search size={20} />
              </div>
              <div className="pr-4">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 leading-none">Status Security</p>
                 <p className="text-sm font-black text-slate-900 uppercase">Verified Link</p>
              </div>
           </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Map Simulation Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-8 group"
        >
          <div className="bg-slate-900 rounded-[32px] md:rounded-[56px] h-[380px] md:h-[640px] relative overflow-hidden shadow-premium border-[8px] md:border-[12px] border-white active-scale-98 transition-all duration-700">
            {/* Precision Grid Layer */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
              <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(#F8FAFC 1px, transparent 1px), linear-gradient(90deg, #F8FAFC 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </div>
            
            <div className="relative w-full h-full p-24">
              {/* Radius Pulse */}
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                 <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="w-[500px] h-[500px] border-2 border-primary-cobalt rounded-full" 
                 />
                 <motion.div 
                    animate={{ scale: [1, 2, 1], opacity: [0.1, 0, 0.1] }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className="absolute w-[500px] h-[500px] border border-blue-400 rounded-full" 
                 />
              </div>

              {/* Dynamic Bus Node */}
              {busLocation && (
                <motion.div 
                  className="absolute z-20"
                  style={{ 
                    left: `${50 + (busLocation.lng - 76.9558) * 5000}%`, 
                    top: `${50 - (busLocation.lat - 11.0168) * 5000}%` 
                  }}
                >
                  <div className="relative flex flex-col items-center group/bus">
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-4 bg-white px-6 py-3 rounded-[24px] shadow-premium border border-slate-100 whitespace-nowrap z-30 flex items-center gap-3 active-scale-95"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary-emerald animate-pulse shadow-[0_0_8px_#10B981]" />
                      <p className="text-[10px] font-black text-slate-900 tracking-wider uppercase leading-none">Bus #45 — 76.955, 11.016</p>
                    </motion.div>
                    
                    <div className="w-20 h-20 bg-primary-cobalt rounded-[32px] flex items-center justify-center text-white shadow-[0_0_60px_rgba(37,99,235,0.4)] border-[6px] border-white transform rotate-45 group-hover/bus:rotate-0 transition-all duration-700">
                      <BusIcon size={32} className="-rotate-45 group-hover/bus:rotate-0 transition-all duration-700" />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Landmark Nodes */}
              {markers.map((m) => (
                <div key={m.id} className="absolute z-10" style={m.pos}>
                  <div className="flex flex-col items-center gap-4">
                     <div className={cn("w-14 h-14 rounded-[24px] flex items-center justify-center shadow-premium border-4 border-white active-scale-90 transition-all cursor-pointer", m.bg, m.color)}>
                        <m.icon size={24} />
                     </div>
                     <p className="text-[10px] font-black text-white px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 uppercase tracking-[0.2em]">{m.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Telemetry Overlay */}
            <div className="absolute bottom-12 left-12 right-12 bg-white/5 backdrop-blur-[32px] p-10 rounded-[48px] border border-white/10 shadow-2xl flex flex-wrap items-center justify-between gap-12 z-30 transition-all group-hover:bg-white/10 group-hover:border-white/20">
              <div className="flex items-center gap-8">
                <div className="w-16 h-16 bg-white rounded-[24px] text-primary-cobalt flex items-center justify-center shadow-premium">
                  <Clock size={28} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 leading-none">ETA Interval</p>
                  <p className="text-4xl font-black text-white tracking-tighter tabular-nums leading-none">{busLocation?.eta || '12'}m</p>
                </div>
              </div>

              <div className="h-12 w-px bg-white/10 hidden md:block" />

              <div className="flex items-center gap-8">
                <div className="w-16 h-16 bg-primary-emerald rounded-[24px] text-white flex items-center justify-center shadow-premium">
                  <Zap size={28} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 leading-none">Current Cruise</p>
                  <p className="text-4xl font-black text-white tracking-tighter tabular-nums leading-none">42 kph</p>
                </div>
              </div>

              <div className="h-12 w-px bg-white/10 hidden md:block" />

              <div className="flex items-center gap-8">
                <div className="w-16 h-16 bg-white/10 rounded-[24px] text-white flex items-center justify-center border border-white/10 shadow-premium">
                  <Compass size={28} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 leading-none">Route Fidelity</p>
                  <p className="text-4xl font-black text-white tracking-tighter tabular-nums leading-none">98.5%</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sidebar Intelligence */}
        <div className="lg:col-span-4 space-y-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="premium-card p-10 space-y-10"
          >
            <div className="flex items-center justify-between">
               <h3 className="text-2xl font-black text-slate-900 tracking-tight">Node Tracking</h3>
               <AlertCircle size={20} className="text-slate-300" />
            </div>
            
            <div className="space-y-12 relative pl-1">
               {/* Activity Vertical Line */}
               <div className="absolute left-[27px] top-2 bottom-2 w-1.5 bg-ghost-white rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ height: ['0%', '100%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="w-full bg-primary-cobalt shadow-[0_0_15px_rgba(37,99,235,0.6)]"
                  />
               </div>

              {[
                { label: 'Departure Phase', station: 'Trinity Main Gate', time: '03:30 PM', status: 'finalized', color: 'emerald' },
                { label: 'Current Node', station: 'Gandhipuram North', time: '03:45 PM', status: 'active', color: 'blue' },
                { label: 'Terminus Node', station: child?.address.split(',')[0] || 'Home Zone', time: '04:15 PM', status: 'pending', color: 'slate' }
              ].map((step, idx) => (
                <div key={step.label} className="flex gap-8 relative z-10 group/item cursor-pointer">
                  <div className={cn(
                    "w-14 h-14 rounded-[24px] flex items-center justify-center shadow-premium transition-all duration-700 active-scale-90",
                    step.status === 'finalized' ? "bg-primary-emerald text-white" : 
                    step.status === 'active' ? "bg-primary-cobalt text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]" : 
                    "bg-white border-2 border-slate-50 text-slate-300"
                  )}>
                    {step.status === 'finalized' ? <ShieldCheck size={24} /> : <Compass size={24} />}
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">{step.label}</p>
                    <p className="text-base font-black text-slate-900 truncate group-hover/item:text-primary-cobalt transition-colors">{step.station}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase mt-1 tracking-widest">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full py-5 bg-ghost-white hover:bg-white border border-slate-100 rounded-[24px] text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 transition-all flex items-center justify-center gap-3 active-scale-95 shadow-sm">
               Detailed Registry Hub <ArrowRight size={14} className="text-primary-cobalt" />
            </button>
          </motion.div>

          {/* Personnel Analytics */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="premium-card p-10 overflow-hidden relative"
          >
            <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-emerald-50 rounded-full blur-[60px] opacity-50" />
            <h3 className="text-xl font-black text-slate-900 mb-10 relative z-10">Transit Personnel</h3>
            
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="relative mb-8">
                 <div className="w-28 h-28 rounded-[40px] bg-slate-100 p-1 bg-gradient-to-tr from-slate-200 to-white shadow-premium">
                    <div className="w-full h-full rounded-[36px] bg-white flex items-center justify-center text-4xl font-black text-slate-200">
                       MK
                    </div>
                 </div>
                 <div className="absolute -bottom-2 -right-2 bg-primary-cobalt text-white p-3 rounded-2xl shadow-premium animate-bounce">
                    <ShieldCheck size={20} />
                 </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-2xl font-black text-slate-900">Muthu Kumar</p>
                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-blue-50 text-primary-cobalt rounded-full border border-blue-100">
                   <div className="w-1.5 h-1.5 rounded-full bg-primary-cobalt animate-pulse" />
                   <span className="text-[10px] font-black uppercase tracking-[0.1em]">Verified Transit Lead</span>
                </div>
                <div className="flex items-center justify-center gap-3 pt-4">
                   <div className="px-4 py-2 bg-ghost-white rounded-xl text-[10px] font-black text-slate-400 border border-slate-50 uppercase tracking-widest">12Y Tenure</div>
                   <div className="px-4 py-2 bg-ghost-white rounded-xl text-[10px] font-black text-slate-400 border border-slate-50 uppercase tracking-widest">Global Cert</div>
                </div>
              </div>

              <button className="w-full mt-10 py-6 bg-slate-900 hover:bg-slate-800 text-white rounded-[28px] shadow-premium font-black text-xs uppercase tracking-[0.2em] transition-all active-scale-95 flex items-center justify-center gap-4">
                <Phone size={20} className="text-primary-emerald" />
                Secure Voice Link
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BusTracking;
