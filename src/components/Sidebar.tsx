import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  UserSquare2, 
  ClipboardCheck, 
  GraduationCap, 
  Wallet, 
  Bus, 
  LogOut,
  Sparkles,
  FileText,
  Award,
  BookOpen,
  TrendingUp
} from 'lucide-react';
import { cn } from '../utils';

const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    logout();
  };

  const adminLinks = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/students', icon: Users, label: 'Students' },
    { to: '/admin/staff', icon: UserSquare2, label: 'Staff' },
    { to: '/admin/fees', icon: Wallet, label: 'Fees' },
    { to: '/admin/academic', icon: TrendingUp, label: 'Academic Overview' },
  ];

  const staffLinks = [
    { to: '/staff', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/staff/attendance', icon: ClipboardCheck, label: 'Attendance' },
    { to: '/staff/marks', icon: GraduationCap, label: 'Marks' },
    { to: '/staff/progress', icon: BookOpen, label: 'Work Progress' },
  ];

  const parentLinks = [
    { to: '/parent', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/parent/attendance', icon: ClipboardCheck, label: 'Attendance' },
    { to: '/parent/marks', icon: GraduationCap, label: 'Marks' },
    { to: '/parent/fees', icon: Wallet, label: 'Fees' },
    { to: '/parent/bus', icon: Bus, label: 'Bus Tracking' },
    { to: '/parent/report', icon: FileText, label: 'Academic Progress' },
  ];

  const links = user?.role === 'admin' ? adminLinks : user?.role === 'staff' ? staffLinks : parentLinks;

  return (
    <div className="flex flex-col w-72 bg-[#0f172a] text-white h-screen sticky top-0 shadow-2xl z-50">
      <div className="p-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-2 shadow-lg shadow-blue-900/20 transform -rotate-3 hover:rotate-0 transition-transform">
            <img 
              src="/assets/logo.png" 
              alt="Trinity Logo" 
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/trinity/100/100';
              }}
            />
          </div>
          <div>
            <h1 className="font-extrabold text-xl tracking-tight leading-none text-white">TRINITY</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Hr Sec School</p>
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 bg-blue-600/10 px-3 py-1 rounded-full border border-blue-500/20">
          <Sparkles className="w-3 h-3 text-blue-400" />
          <span className="text-[9px] font-bold uppercase tracking-widest text-blue-400 italic">Arise and Shine</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
        <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">Main Navigation</p>
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-200 group relative",
                isActive 
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-900/40" 
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
              )}
            >
              <link.icon size={22} className={cn("transition-transform duration-300", isActive ? "scale-110" : "group-hover:scale-110")} />
              <span className="font-semibold tracking-wide">{link.label}</span>
              {isActive && (
                <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_white]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-6">
        <div className="p-5 bg-slate-800/40 rounded-3xl border border-slate-700/30 backdrop-blur-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-lg font-black text-white border border-slate-600 shadow-lg">
              {user?.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{user?.name}</p>
              <div className="flex items-center gap-1.5">
                <div className={cn("w-1.5 h-1.5 rounded-full", user?.role === 'admin' ? "bg-red-500" : user?.role === 'staff' ? "bg-emerald-500" : "bg-purple-500")} />
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{user?.role}</p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-3 px-4 py-3 w-full bg-slate-800/60 hover:bg-red-500/10 hover:text-red-400 text-slate-400 rounded-xl transition-all duration-300 font-bold text-xs uppercase tracking-widest border border-slate-700/50 hover:border-red-500/20"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
