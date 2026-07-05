import React, { useState } from 'react';
import { Settings, Lock, Unlock, X } from 'lucide-react';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { motion, AnimatePresence } from 'motion/react';

export const AdminControls = () => {
  const { isEditMode, setEditMode } = usePortfolioStore();
  const [showAuth, setShowAuth] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '0498') {
      setEditMode(true);
      setShowAuth(false);
      setPasscode('');
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => isEditMode ? setEditMode(false) : setShowAuth(true)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-xl backdrop-blur-md transition-all ${
          isEditMode 
            ? 'bg-indigo-600 text-white animate-pulse' 
            : 'bg-white/80 text-indigo-600 border border-indigo-100'
        }`}
      >
        {isEditMode ? <Unlock size={24} /> : <Settings size={24} />}
      </motion.button>

      <AnimatePresence>
        {showAuth && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 right-0 w-72 bg-white/95 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-slate-200"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-800">관리자 인증</h3>
              <button onClick={() => setShowAuth(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAuth} className="space-y-4">
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Passcode</label>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className={`w-full p-3 bg-slate-50 rounded-xl border outline-none transition-all ${
                    error ? 'border-red-400 shake animate-bounce' : 'border-indigo-100 focus:border-indigo-400'
                  }`}
                  placeholder="0000"
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors"
              >
                잠금 해제
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {isEditMode && (
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-4 z-[100]"
        >
          <span className="text-sm font-medium">편집 모드 활성화됨</span>
          <button 
            onClick={() => setEditMode(false)}
            className="bg-white text-indigo-600 px-4 py-1 rounded-full text-xs font-bold hover:bg-indigo-50 transition-colors"
          >
            편집 완료
          </button>
        </motion.div>
      )}
    </div>
  );
};
