import React, { useState } from 'react';
import { Bell, Search, User, Settings, HelpCircle, LayoutGrid, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSchool } from '../context/SchoolContext';
import { motion, AnimatePresence } from 'motion/react';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { notifications } = useSchool();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 md:h-24 bg-white/80 backdrop-blur-xl flex items-center justify-between px-4 md:px-12 sticky top-0 z-40 transition-all duration-300 shadow-sm border-b border-slate-50">
      {/* Mobile-Only Branding (Centered-like layout via flex) */}
      <div className="flex lg:hidden items-center gap-2">
         <img src="/assets/logo.png" className="w-8 h-8 object-contain" alt="Logo" onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/trinity/40/40')} />
         <h1 className="text-lg font-black text-slate-900 tracking-tight">Trinity Portal</h1>
      </div>

      {/* Desktop Greeting */}
      <div className="hidden lg:flex flex-col truncate pr-2">
        <h2 className="text-lg md:text-2xl font-black text-slate-900 leading-tight truncate">Hello, {user?.name.split(' ')[0]}</h2>
        <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest mt-0.5 whitespace-nowrap">Plan Smarter Today</p>
      </div>

      <div className="flex items-center gap-3 md:gap-6 shrink-0">
        <div className="flex items-center gap-2 md:gap-4 relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 md:p-3 bg-ghost-white text-slate-400 hover:text-primary-cobalt hover:bg-white hover:shadow-soft rounded-xl md:rounded-2xl transition-all duration-300 active-scale-98 relative min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <Bell size={20} className="md:w-6 md:h-6" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white shadow-sm" />
          </button>
          
          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="absolute top-16 right-0 w-[calc(100vw-32px)] md:w-80 bg-white rounded-[32px] shadow-premium border border-slate-100 overflow-hidden z-50 p-6"
              >
                <div className="flex items-center justify-between mb-6">
                   <h3 className="text-lg font-black text-slate-900">Notifications</h3>
                   <button onClick={() => setShowNotifications(false)} className="p-2 hover:bg-slate-50 rounded-xl transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
                      <X size={18} className="text-slate-400" />
                   </button>
                </div>
                
                <div className="space-y-4 max-h-80 overflow-y-auto scrollbar-none">
                  {notifications.map((n) => (
                    <div key={n.id} className="p-4 bg-ghost-white rounded-2xl hover:bg-white hover:shadow-soft transition-all cursor-pointer group">
                      <p className="text-sm font-black text-slate-900 mb-1">{n.title}</p>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{n.message}</p>
                    </div>
                  ))}
                </div>
                
                <button className="w-full mt-6 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest active-scale-98 transition-all min-h-[44px]">
                   View Notification Hub
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="relative group hidden md:block">
           <div className="w-12 h-12 md:w-14 md:h-14 rounded-full p-1 bg-gradient-to-tr from-primary-cobalt to-indigo-400">
              <div className="w-full h-full rounded-full bg-white p-0.5">
                 <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center text-primary-cobalt text-lg md:text-xl font-black">
                    {user?.name.charAt(0)}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
