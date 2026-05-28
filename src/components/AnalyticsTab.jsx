import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, ArrowRight, BarChart3, Star, Zap, CheckCircle2, ChevronRight, FileDown } from 'lucide-react';

const AnalyticsTab = ({ data }) => {
  const { scores, attemptHistory, insights } = data;
  const [exporting, setExporting] = useState(false);

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      alert("Mastery report downloaded successfully!");
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-12">
      
      {/* Mastery Header Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card glow-border rounded-3xl p-6 shadow-premium relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple/10 to-primary-blue/10 rounded-bl-full blur-sm pointer-events-none" />
        
        <div className="flex justify-between items-start border-b border-slate-500/10 pb-4">
          <div>
            <span className="text-[10px] font-bold text-purple uppercase tracking-widest block mb-1">Subject Placements</span>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
              Mastery Analysis
              <BarChart3 size={18} className="text-purple" />
            </h2>
          </div>
          <div className="text-right">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Total Score</span>
            <span className="text-xl font-black text-slate-900">{scores.totalScore}<span className="text-xs text-slate-500 font-bold">/{scores.maxScore}</span></span>
          </div>
        </div>

        {/* Detailed State Rank / Percentile Widgets */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="bg-brand-section/50 border border-slate-500/5 rounded-2xl p-4 text-center">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">State Rank (Tent.)</span>
            <span className="text-xl font-extrabold text-primary-blue mt-1 block">#{scores.stateRank}</span>
          </div>
          <div className="bg-brand-section/50 border border-slate-500/5 rounded-2xl p-4 text-center">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Percentile</span>
            <span className="text-xl font-extrabold text-purple mt-1 block">{scores.percentile}%</span>
          </div>
        </div>

        {/* Export Data Module */}
        <div className="mt-6 pt-5 border-t border-slate-500/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <span className="text-[10px] font-extrabold text-slate-900 uppercase tracking-wide">Export Data</span>
            <p className="text-[11px] text-slate-500 leading-normal mt-0.5">Generate a high-fidelity PDF breakdown of counseling eligibility.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleExport}
            disabled={exporting}
            className="px-5 py-2.5 rounded-full bg-gradient-btn text-white text-xs font-bold shadow-glow-blue flex items-center gap-1.5 hover:shadow-premium-hover shrink-0 disabled:opacity-70 transition-all duration-300"
          >
            {exporting ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Exporting...</span>
              </>
            ) : (
              <>
                <FileDown size={14} />
                <span>Download Reports</span>
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* Subject Analytics Accuracy Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-4"
      >
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Subject Analytics</h3>
          <span className="text-[9px] font-bold text-slate-500 bg-brand-section border border-slate-500/10 px-2 py-0.5 rounded-full">Accuracy Track</span>
        </div>

        <div className="space-y-3">
          {/* Math Accuracy */}
          <div className="bg-white border border-slate-500/5 rounded-2xl p-4 shadow-sm flex items-center justify-between hover:border-primary-blue/10 transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary-blue/5 text-primary-blue flex items-center justify-center font-bold text-sm">M</div>
              <div className="text-left">
                <span className="text-xs font-bold text-slate-900 block">Mathematics</span>
                <span className="text-[9px] font-semibold text-slate-500">{scores.mathematics.questions} Questions</span>
              </div>
            </div>
            <div className="text-right flex items-center gap-3">
              <div>
                <span className="text-[9px] font-bold text-slate-500 block uppercase">Accuracy</span>
                <span className="text-xs font-bold text-primary-blue">{scores.mathematics.accuracy}%</span>
              </div>
              <div className="w-12 bg-brand-section rounded-full h-1 overflow-hidden">
                <div className="bg-primary-blue h-full rounded-full" style={{ width: `${scores.mathematics.accuracy}%` }} />
              </div>
            </div>
          </div>

          {/* Physics Accuracy */}
          <div className="bg-white border border-slate-500/5 rounded-2xl p-4 shadow-sm flex items-center justify-between hover:border-purple/10 transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple/5 text-purple flex items-center justify-center font-bold text-sm">P</div>
              <div className="text-left">
                <span className="text-xs font-bold text-slate-900 block">Physics</span>
                <span className="text-[9px] font-semibold text-slate-500">{scores.physics.questions} Questions</span>
              </div>
            </div>
            <div className="text-right flex items-center gap-3">
              <div>
                <span className="text-[9px] font-bold text-slate-500 block uppercase">Accuracy</span>
                <span className="text-xs font-bold text-purple">{scores.physics.accuracy}%</span>
              </div>
              <div className="w-12 bg-brand-section rounded-full h-1 overflow-hidden">
                <div className="bg-purple h-full rounded-full" style={{ width: `${scores.physics.accuracy}%` }} />
              </div>
            </div>
          </div>

          {/* Chemistry Accuracy */}
          <div className="bg-white border border-slate-500/5 rounded-2xl p-4 shadow-sm flex items-center justify-between hover:border-teal/10 transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal/5 text-teal flex items-center justify-center font-bold text-sm">C</div>
              <div className="text-left">
                <span className="text-xs font-bold text-slate-900 block">Chemistry</span>
                <span className="text-[9px] font-semibold text-slate-500">{scores.chemistry.questions} Questions</span>
              </div>
            </div>
            <div className="text-right flex items-center gap-3">
              <div>
                <span className="text-[9px] font-bold text-slate-500 block uppercase">Accuracy</span>
                <span className="text-xs font-bold text-teal">{scores.chemistry.accuracy}%</span>
              </div>
              <div className="w-12 bg-brand-section rounded-full h-1 overflow-hidden">
                <div className="bg-teal h-full rounded-full" style={{ width: `${scores.chemistry.accuracy}%` }} />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Attempt History Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Attempt History</h3>
          <span className="text-[10px] font-bold text-primary-blue hover:underline cursor-pointer flex items-center gap-0.5">
            View All <ChevronRight size={10} />
          </span>
        </div>

        <div className="space-y-3">
          {attemptHistory.map((attempt) => (
            <div
              key={attempt.id}
              className="bg-white border border-slate-500/5 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-primary-blue/10 transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900">{attempt.name}</span>
                  <span className="text-[9px] font-semibold text-slate-500 px-2 py-0.5 bg-brand-section rounded-full border border-slate-500/5">
                    {attempt.type}
                  </span>
                </div>
                <span className="text-[9px] font-semibold text-slate-500 mt-1 block">Completed: {attempt.date}</span>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-500/5">
                <div className="text-left sm:text-right">
                  <span className="text-[9px] font-bold text-slate-500 uppercase block">Score details</span>
                  <span className="text-xs font-bold text-slate-900">{attempt.score} <span className="text-[10px] text-slate-500">/{attempt.max}</span></span>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <span className="text-xs font-black text-slate-900">{attempt.percentage}%</span>
                  </div>
                  <div className={`p-1 rounded-full ${attempt.trend === 'up' ? 'bg-mint/10 text-mint' : 'bg-red-500/10 text-red-500'}`}>
                    {attempt.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Insights Strength/Improvement Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-4"
      >
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider px-1">Key Insights</h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          {/* Key Strengths */}
          <div className="bg-gradient-to-br from-mint/5 to-white border border-mint/20 rounded-2xl p-5 relative overflow-hidden group hover:shadow-sm transition-all">
            <div className="absolute -right-4 -top-4 w-12 h-12 bg-mint/10 rounded-full flex items-center justify-center text-mint">
              <Star size={16} />
            </div>
            <span className="text-[9px] font-extrabold text-mint uppercase tracking-wider block">Key Strength</span>
            <h4 className="text-xs font-bold text-slate-900 mt-1">{insights.strength.topic}</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed mt-2">{insights.strength.description}</p>
          </div>

          {/* Improvement Area */}
          <div className="bg-gradient-to-br from-purple/5 to-white border border-purple/20 rounded-2xl p-5 relative overflow-hidden group hover:shadow-sm transition-all">
            <div className="absolute -right-4 -top-4 w-12 h-12 bg-purple/10 rounded-full flex items-center justify-center text-purple">
              <Zap size={16} />
            </div>
            <span className="text-[9px] font-extrabold text-purple uppercase tracking-wider block">Improvement Area</span>
            <h4 className="text-xs font-bold text-slate-900 mt-1">{insights.improvement.topic}</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed mt-2">{insights.improvement.description}</p>
          </div>
        </div>

        {/* Micro badge indicator */}
        <div className="bg-brand-section border border-slate-500/10 rounded-xl p-3 text-center text-xs font-semibold text-slate-900 flex items-center justify-center gap-1.5">
          <CheckCircle2 className="text-mint shrink-0" size={14} />
          {insights.microStats}
        </div>
      </motion.div>
    </div>
  );
};

export default AnalyticsTab;
