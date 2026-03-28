import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, Sparkles, ArrowRight, ShieldCheck, GraduationCap, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../utils';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const success = await login(email, password);
      if (success) {
        const savedUser = JSON.parse(localStorage.getItem('trinity_user') || '{}');
        if (savedUser.role === 'admin') navigate('/admin');
        else if (savedUser.role === 'staff') navigate('/staff');
        else navigate('/parent');
      } else {
        setError('Verification failed. Invalid credentials provided.');
      }
    } catch (err) {
      setError('A secure connection could not be established.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-['Outfit']">
      {/* Left Visual Section (Desktop) */}
      <section className="hidden lg:flex w-1/2 relative overflow-hidden items-center justify-center p-20">
         {/* Institutional Heritage Image Backdrop */}
         <div className="absolute inset-0 z-0">
            <img 
               src="/src/assets/login-hero.jpg" 
               alt="Trinity School Heritage" 
               className="w-full h-full object-cover"
               onError={(e) => {
                  (e.target as any).src = 'https://images.unsplash.com/photo-1523050853063-bd388f9f79b5?auto=format&fit=crop&q=80';
               }}
            />
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/40" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.2),transparent)]" />
         </div>
         
         <div className="relative z-10 max-w-xl space-y-12">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="w-32 h-32 bg-white rounded-[40px] p-6 shadow-2xl flex items-center justify-center"
            >
               <img src="/assets/logo.png" alt="Trinity Logo" className="w-full h-full object-contain" onError={(e) => (e.target as any).src = 'https://picsum.photos/seed/trinity/100/100'} />
            </motion.div>
            
            <div className="space-y-6">
               <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="inline-flex items-center gap-2 bg-primary-cobalt/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/10"
               >
                  <Sparkles size={14} className="text-primary-cobalt" />
                  <span className="text-[10px] font-black text-white uppercase tracking-[0.2em] leading-none">Established Excellence</span>
               </motion.div>

               <motion.p 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.25 }}
                 className="text-base text-slate-200/90 font-medium leading-relaxed italic border-l-4 border-primary-cobalt/40 pl-6 max-w-lg"
               >
                 "Our education apostolate aim at the formation of human person with deep rooted faith in God, an affectionate love for his brethren and loyalty to the Nation. We develop inquiring, knowledgeable and caring young people who help to create a better and more peaceful world through intercultural understanding and respect."
               </motion.p>
            </div>

            <div className="absolute bottom-[-100px] left-[-80px] text-white/5 font-black text-[12rem] tracking-tighter pointer-events-none uppercase italic">
               Trinity
            </div>
         </div>
      </section>

      {/* Right Form Section */}
      <section className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative">
         <div className="lg:hidden absolute inset-0 bg-ghost-white -z-10" />
         
         <motion.div 
           initial={{ scale: 0.95, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="w-full max-w-lg space-y-12"
         >
            <div className="flex items-center justify-between">
               <div className="lg:hidden w-16 h-16 bg-white rounded-[24px] p-2 flex items-center justify-center shadow-soft border border-slate-100">
                  <img src="/assets/logo.png" className="w-full h-full object-contain" onError={(e) => (e.target as any).src = 'https://picsum.photos/seed/trinity-mobile/60/60'} />
               </div>
               <div className="text-right flex-1 lg:text-left">
                  <h2 className="text-4xl font-black text-slate-900 tracking-tight">Portal Access</h2>
                  <p className="text-sm font-medium text-slate-500 mt-1 uppercase tracking-widest leading-none">Enter your institutional credentials</p>
               </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
               <AnimatePresence mode="wait">
                  {error && (
                     <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-rose-50 border border-rose-100 p-5 rounded-3xl flex items-center gap-4 text-rose-600"
                     >
                        <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                           <ShieldCheck size={20} />
                        </div>
                        <p className="text-xs font-black uppercase tracking-widest leading-tight">{error}</p>
                     </motion.div>
                  )}
               </AnimatePresence>

               <div className="space-y-6">
                  <div className="space-y-2 group">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Authentication Point</label>
                     <div className="relative">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-cobalt transition-colors" size={20} />
                        <input
                           type="email"
                           required
                           value={email}
                           onChange={(e) => setEmail(e.target.value)}
                           className="w-full pl-14 pr-6 py-5 bg-ghost-white border-2 border-transparent focus:border-primary-cobalt/20 focus:bg-white rounded-[24px] outline-none transition-all font-bold text-slate-900 shadow-sm"
                           placeholder="principal@trinity.edu"
                        />
                     </div>
                  </div>

                  <div className="space-y-2 group">
                     <div className="flex items-center justify-between px-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Secure Key</label>
                     </div>
                     <div className="relative">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-cobalt transition-colors" size={20} />
                        <input
                           type="password"
                           required
                           value={password}
                           onChange={(e) => setPassword(e.target.value)}
                           className="w-full pl-14 pr-6 py-5 bg-ghost-white border-2 border-transparent focus:border-primary-cobalt/20 focus:bg-white rounded-[24px] outline-none transition-all font-bold text-slate-900 shadow-sm"
                           placeholder="••••••••••••"
                        />
                     </div>
                  </div>
               </div>

               <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-slate-900 text-white rounded-[24px] py-6 font-black text-xs uppercase tracking-[0.2em] shadow-premium active-scale-98 transition-all flex items-center justify-center gap-4 hover:bg-slate-800 disabled:opacity-50"
               >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Sign In to Terminal</span>
                      <ArrowRight size={20} className="text-primary-cobalt" />
                    </>
                  )}
               </button>

               <div className="pt-8 space-y-6">
                  <div className="flex items-center gap-4">
                     <div className="h-px flex-1 bg-slate-100" />
                     <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Simulation Nodes</p>
                     <div className="h-px flex-1 bg-slate-100" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                     {[
                        { role: 'Admin', email: 'admin@school.com', icon: Globe },
                        { role: 'Staff', email: 'staff@school.com', icon: GraduationCap },
                        { role: 'Parent', email: 'parent@school.com', icon: Sparkles }
                     ].map((demo) => (
                        <button
                           key={demo.role}
                           type="button"
                           onClick={() => {
                              setEmail(demo.email);
                              setPassword('123456');
                           }}
                           className="flex flex-col items-center gap-2 p-5 rounded-[24px] bg-ghost-white border border-slate-50 hover:border-primary-cobalt/20 hover:bg-white transition-all active-scale-95 group shadow-sm"
                        >
                           <demo.icon size={20} className="text-slate-400 group-hover:text-primary-cobalt transition-colors" />
                           <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{demo.role}</span>
                        </button>
                     ))}
                  </div>
               </div>
            </form>

            <footer className="text-center pt-10">
               <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">
                  © {new Date().getFullYear()} Trinity Matric Academy • Hr Sec School
               </p>
            </footer>
         </motion.div>
      </section>
    </div>
  );
};

export default Login;
