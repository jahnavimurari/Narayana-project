import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, FileSpreadsheet, Loader2, AlertCircle, Sparkles } from 'lucide-react';

const InputForm = ({ onAnalyze, isLoading, error, onUseDemo }) => {
  const [regNo, setRegNo] = useState('');
  const [hallTicket, setHallTicket] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!regNo.trim() || !hallTicket.trim()) return;
    onAnalyze(regNo, hallTicket);
  };

  return (
    <div className="w-full max-w-md px-4 py-8 mx-auto">
      {/* Brand logo & header in form */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center mb-8"
      >
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary-blue/10 text-primary-blue border border-primary-blue/20 mb-4">
          <Sparkles size={12} className="text-primary-blue animate-pulse" />
          Futuristic Score Analytics
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
          EAPCET Result <span className="text-gradient-primary">Analyzer 2026</span>
        </h1>
        <p className="text-sm text-slate-500 max-w-xs mx-auto">
          Instantly check your marks, performance, and detailed engineering analysis.
        </p>
      </motion.div>

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        className="glass-card glow-border rounded-3xl p-8 shadow-premium relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-blue/10 to-purple/10 rounded-bl-full blur-sm pointer-events-none" />

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div>
            <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Registration Number
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-primary-blue transition-colors">
                <KeyRound size={18} />
              </div>
              <input
                type="text"
                value={regNo}
                onChange={(e) => setRegNo(e.target.value)}
                placeholder="Enter Reg No. (e.g. 2026AUT0451)"
                required
                disabled={isLoading}
                className="w-full pl-12 pr-4 py-3.5 bg-brand-section/70 border border-slate-500/10 rounded-full text-slate-900 text-sm placeholder:text-slate-500/60 focus:outline-none focus:border-primary-blue focus:bg-white focus:shadow-glow-blue transition-all duration-300"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Hall Ticket Number
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-primary-blue transition-colors">
                <FileSpreadsheet size={18} />
              </div>
              <input
                type="text"
                value={hallTicket}
                onChange={(e) => setHallTicket(e.target.value)}
                placeholder="Enter HT No. (e.g. M23173517)"
                required
                disabled={isLoading}
                className="w-full pl-12 pr-4 py-3.5 bg-brand-section/70 border border-slate-500/10 rounded-full text-slate-900 text-sm placeholder:text-slate-500/60 focus:outline-none focus:border-primary-blue focus:bg-white focus:shadow-glow-blue transition-all duration-300"
              />
            </div>
          </div>

          <div className="pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading || !regNo.trim() || !hallTicket.trim()}
              className={`w-full py-4 text-white text-sm font-semibold rounded-full bg-gradient-btn shadow-glow-blue flex items-center justify-center gap-2 hover:shadow-premium-hover disabled:opacity-50 disabled:pointer-events-none transition-all duration-300 ${
                isLoading ? 'blur-[1px]' : ''
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Fetching Result...</span>
                </>
              ) : (
                <span>Analyze Result</span>
              )}
            </motion.button>
          </div>
        </form>

        {/* Shimmer loading effect wrapper */}
        {isLoading && (
          <div className="absolute inset-0 bg-white/40 pointer-events-none overflow-hidden">
            <div className="w-full h-full shimmer-bg animate-shimmer absolute inset-0" />
          </div>
        )}
      </motion.div>

      {/* Error UI Card */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="mt-6 rounded-2xl p-4 bg-gradient-to-r from-red-500/5 to-pink-500/5 border border-red-500/20 text-red-600 shadow-sm flex items-start gap-3"
          >
            <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={20} />
            <div className="flex-1">
              <h4 className="font-bold text-sm">Unable to fetch result</h4>
              <p className="text-xs text-red-500/80 mt-1">{error || 'Please check your inputs or try again later.'}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Demo Access */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center mt-8 space-y-3"
      >
        <div className="text-xs text-slate-500">
          Want to experience the analyzer instantly?
        </div>
        <button
          onClick={onUseDemo}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-gradient-to-r from-primary-blue/5 to-purple/5 text-primary-blue hover:from-primary-blue/10 hover:to-purple/10 border border-primary-blue/10 hover:border-primary-blue/20 transition-all duration-300 shadow-sm hover:shadow-md"
        >
          <Sparkles size={13} className="text-purple animate-pulse" />
          Explore Demo Dashboard
        </button>
      </motion.div>
    </div>
  );
};

export default InputForm;
