import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scan, ChevronRight, User } from 'lucide-react';

export const Onboarding = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState<'splash' | 'login' | 'scan' | 'register'>('splash');

  useEffect(() => {
    if (step === 'splash') {
      const timer = setTimeout(() => setStep('login'), 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="fixed inset-0 z-[200] bg-pure-black flex flex-col items-center justify-center p-6">
      <AnimatePresence mode="wait">
        {step === 'splash' && (
          <motion.div
            key="splash"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <h1 className="ritual-text text-5xl font-bold text-white mb-4">飞鸟迁途</h1>
            <p className="display-text text-xs text-migration-blue-glow tracking-[0.5em] uppercase">Project Re-Wing</p>
          </motion.div>
        )}

        {step === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-md space-y-8"
          >
            <div className="text-center mb-12">
              <h2 className="ritual-text text-3xl font-bold text-white mb-2">欢迎回来</h2>
              <p className="text-white/50 text-sm">连接您的智能脚环，探索候鸟世界</p>
            </div>
            
            <button 
              onClick={() => setStep('scan')}
              className="w-full py-4 glass-card rounded-2xl border border-migration-blue-glow/30 text-migration-blue-glow font-bold flex items-center justify-center gap-3 hover:bg-migration-blue-glow/10 transition-all"
            >
              <Scan size={20} />
              扫描设备登录
            </button>
            
            <button 
              onClick={() => setStep('register')}
              className="w-full py-4 bg-white/5 rounded-2xl text-white/70 font-medium hover:bg-white/10 transition-all"
            >
              手机号快捷登录
            </button>
          </motion.div>
        )}

        {step === 'scan' && (
          <motion.div
            key="scan"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="text-center space-y-8"
          >
            <div className="w-32 h-32 mx-auto bg-migration-blue-glow/10 rounded-full flex items-center justify-center relative">
              <div className="absolute inset-0 border-2 border-migration-blue-glow/30 rounded-full animate-ping"></div>
              <Scan size={48} className="text-migration-blue-glow animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">正在寻找设备...</h3>
              <p className="text-white/50 text-sm">请将手机靠近 NFC 智能脚环</p>
            </div>
            <button 
              onClick={() => setStep('register')}
              className="text-migration-blue-glow text-sm underline underline-offset-4"
            >
              模拟扫描成功
            </button>
          </motion.div>
        )}

        {step === 'register' && (
          <motion.div
            key="register"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md space-y-6"
          >
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-4">
                <User size={32} className="text-white/50" />
              </div>
              <h2 className="text-2xl font-bold text-white">完善观察者档案</h2>
            </div>
            
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="您的代号 (如: 追风者)" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-migration-blue-glow/50 transition-colors"
              />
              <button 
                onClick={onComplete}
                className="w-full py-4 bg-migration-blue-glow text-pure-black font-bold rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                进入迁徙之旅 <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
