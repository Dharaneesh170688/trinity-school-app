import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  ClipboardCheck, 
  User,
  GraduationCap,
  Bus,
  Wallet,
  BookOpen,
  FileText
} from 'lucide-react';
import { cn } from '../utils';
import { motion } from 'motion/react';

const BottomNav: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  const getLinks = () => {
    if (user?.role === 'admin') {
      return [
        { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/admin/students', icon: Users, label: 'Students' },
        { to: '/admin/academic', icon: ClipboardCheck, label: 'Attendance' },
        { to: '/admin/staff', icon: User, label: 'Profile' },
      ];
    }

    if (user?.role === 'staff') {
      return [
        { to: '/staff', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/staff/marks', icon: GraduationCap, label: 'Students' },
        { to: '/staff/attendance', icon: ClipboardCheck, label: 'Attendance' },
        { to: '/staff/progress', icon: User, label: 'Profile' },
      ];
    }

    // Parent
    return [
      { to: '/parent', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/parent/marks', icon: GraduationCap, label: 'Students' },
      { to: '/parent/bus', icon: Bus, label: 'Tracker' },
      { to: '/parent/fees', icon: User, label: 'Profile' },
    ];
  };

  const links = getLinks();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl z-50 flex items-stretch justify-around border-t border-slate-100 lg:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.04)] safe-area-bottom">
      {links.map((link) => {
        const isActive = location.pathname === link.to;
        return (
          <Link
            key={link.to}
            to={link.to}
            className={cn(
              "flex flex-col items-center justify-center gap-1 py-2 flex-1 transition-all duration-200 relative min-h-[60px]",
              isActive ? "text-purple-600" : "text-slate-400 active:text-slate-600"
            )}
          >
            {isActive && (
              <motion.div 
                layoutId="bottomNavIndicator"
                className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-[3px] bg-purple-600 rounded-full"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
            <link.icon 
              size={22} 
              strokeWidth={isActive ? 2.5 : 2}
              className={cn(
                "transition-all duration-200",
                isActive && "scale-110"
              )} 
            />
            <span className={cn(
              "text-[9px] uppercase tracking-tight leading-none",
              isActive ? "font-black" : "font-bold"
            )}>
              {link.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;
