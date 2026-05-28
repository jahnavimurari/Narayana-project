import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MapPin, CheckCircle, GraduationCap, ChevronRight } from 'lucide-react';

const PredictorTab = ({ data }) => {
  const { scores, institutionsWithinReach } = data;
  const [estimating, setEstimating] = useState(false);
  const [estimated, setEstimated] = useState(false);

  const triggerEstimation = () => {
    setEstimating(true);
    setTimeout(() => {
      setEstimating(false);
      setEstimated(true);
    }, 1800);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-12">
      {/* Prediction Intro Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card glow-border rounded-3xl p-6 shadow-premium relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-sky-blue/10 to-teal/10 rounded-bl-full blur-md" />
        
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-blue/10 text-sky-blue flex items-center justify-center shrink-0 border border-sky-blue/20">
            <Sparkles className="animate-pulse" size={24} />
          </div>
          <div>
            <span className="text-[10px] font-bold text-sky-blue uppercase tracking-widest block mb-1">
              AI Analytics Engine
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Predict Your Future Rank
            </h2>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Leverage our AI-driven predictive modeling based on 10 years of historical data to estimate your EAPCET 2026 performance with 98% accuracy.
            </p>
          </div>
        </div>

        {/* Score Metrics Summary */}
        <div className="mt-6 space-y-3">
          <h3 className="text-xs font-bold text-slate-900 tracking-wider uppercase px-1">Score Metrics</h3>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-brand-section/50 border border-slate-500/5 rounded-2xl p-3 text-center">
              <span className="text-[10px] font-semibold text-slate-500 block">Mathematics</span>
              <span className="text-sm font-bold text-primary-blue mt-1 block">{scores.mathematics.score} / {scores.mathematics.total}</span>
            </div>
            <div className="bg-brand-section/50 border border-slate-500/5 rounded-2xl p-3 text-center">
              <span className="text-[10px] font-semibold text-slate-500 block">Physics</span>
              <span className="text-sm font-bold text-purple mt-1 block">{scores.physics.score} / {scores.physics.total}</span>
            </div>
            <div className="bg-brand-section/50 border border-slate-500/5 rounded-2xl p-3 text-center">
              <span className="text-[10px] font-semibold text-slate-500 block">Chemistry</span>
              <span className="text-sm font-bold text-teal mt-1 block">{scores.chemistry.score} / {scores.chemistry.total}</span>
            </div>
          </div>
        </div>

        {/* Estimate Rank Trigger */}
        <div className="mt-6">
          {!estimated && !estimating ? (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={triggerEstimation}
              className="w-full py-4 text-white text-sm font-bold bg-sky-blue hover:bg-sky-blue/90 shadow-glow-teal hover:shadow-premium-hover rounded-2xl transition-all duration-300"
            >
              Estimate Rank
            </motion.button>
          ) : estimating ? (
            <div className="w-full py-4 rounded-2xl bg-sky-blue/5 border border-sky-blue/20 flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-sky-blue" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="text-xs font-bold text-sky-blue uppercase tracking-wider">Modeling Rank Distributions...</span>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-r from-sky-blue/5 to-teal/5 border border-sky-blue/10 rounded-2xl p-6 text-center space-y-4"
            >
              <div>
                <span className="text-[10px] font-extrabold text-sky-blue uppercase tracking-wider">Analysis Output</span>
                <div className="text-3xl font-black text-slate-900 mt-1">
                  #{scores.stateRank - 32} - #{scores.stateRank + 38}
                </div>
                <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mt-1">Estimated State Rank Range</div>
                <p className="text-xs text-slate-500 leading-relaxed mt-2 max-w-sm mx-auto">
                  Your performance indicates a strong potential for the Tier-1 institutions.
                </p>
              </div>

              {/* Progress bars inside predictor */}
              <div className="flex flex-col items-center justify-center pt-2">
                <div className="relative w-28 h-28 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="56"
                      cy="56"
                      r="48"
                      stroke="#F5F7FB"
                      strokeWidth="8"
                      fill="transparent"
                    />
                    <motion.circle
                      cx="56"
                      cy="56"
                      r="48"
                      stroke="#3FA9D6"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 48}
                      initial={{ strokeDashoffset: 2 * Math.PI * 48 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 48 * (1 - scores.percentile / 100) }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-lg font-black text-slate-900">{scores.percentile}%</span>
                    <span className="text-[8px] font-extrabold text-slate-500 uppercase block">Percentile</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Institutions Within Reach Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-4"
      >
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Institutions Within Reach</h3>
          <span className="text-[10px] font-extrabold text-sky-blue bg-sky-blue/10 border border-sky-blue/20 px-2 py-0.5 rounded-full">3 Matches</span>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {institutionsWithinReach.map((inst, index) => (
            <motion.div
              key={inst.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="glass-card rounded-2xl overflow-hidden border border-slate-500/5 shadow-sm hover:shadow-premium transition-all duration-300 flex flex-col h-full group"
            >
              {/* College Image */}
              <div className="h-28 overflow-hidden relative">
                <img
                  src={inst.image}
                  alt={inst.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute top-2 right-2 text-[8px] font-extrabold text-white bg-black/40 backdrop-blur-md px-2 py-1 rounded-full border border-white/20">
                  {inst.probability} Match
                </span>
                <span className="absolute bottom-2 left-3 text-xs font-black text-white">
                  {inst.name}
                </span>
              </div>

              {/* Card Details */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-white">
                <div>
                  <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest block">{inst.tag}</span>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1">{inst.description}</p>
                </div>

                <div className="pt-2 border-t border-slate-500/5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold text-mint">
                    <CheckCircle size={10} />
                    {inst.badge}
                  </span>
                  <button className="p-1 rounded-full bg-slate-900/5 text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                    <ChevronRight size={10} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default PredictorTab;
