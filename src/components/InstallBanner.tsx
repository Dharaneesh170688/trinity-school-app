import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone, ArrowBigDownDash } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const InstallBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setDeferredPrompt(e);
      // Show the banner
      setIsVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsVisible(false);
    }

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    // Show the install prompt
    deferredPrompt.prompt();

    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('User accepted the install prompt');
    } else {
      console.log('User dismissed the install prompt');
    }

    // We've used the prompt, and can't use it again
    setDeferredPrompt(null);
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-[85px] lg:bottom-6 left-4 right-4 z-[60] md:max-w-md md:left-auto md:right-8"
        >
          <div className="bg-slate-900 text-white p-5 rounded-[28px] shadow-2xl border border-white/10 flex items-center justify-between gap-4 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20 shrink-0">
                <Smartphone className="text-white" size={24} />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-sm font-black tracking-tight leading-none">Install Trinity Portal</h4>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Web App (PWA) • 3.2 MB</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleInstallClick}
                className="bg-white text-slate-900 px-5 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-purple-100 transition-colors active:scale-95"
              >
                Download
              </button>
              <button
                onClick={() => setIsVisible(false)}
                className="p-3 text-slate-400 hover:text-white transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InstallBanner;
