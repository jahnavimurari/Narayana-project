import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Award, ShieldCheck, CheckCircle2, Award as AwardIcon } from 'lucide-react';

const ScorecardTab = ({ data }) => {
  const { student, scores } = data;
  const [downloading, setDownloading] = useState(false);

  // Helper to determine stream status style
  const getStatusStyle = (percentage) => {
    if (percentage >= 90) return { label: 'Excellent', color: 'text-mint border-mint/20 bg-mint/5', glow: 'shadow-glow-teal' };
    if (percentage >= 75) return { label: 'Very Good', color: 'text-primary-blue border-primary-blue/20 bg-primary-blue/5', glow: 'shadow-glow-blue' };
    if (percentage >= 60) return { label: 'Good', color: 'text-sky-blue border-sky-blue/20 bg-sky-blue/5', glow: 'shadow-glow-teal' };
    return { label: 'Needs Improvement', color: 'text-purple border-purple/20 bg-purple/5', glow: 'shadow-glow-purple' };
  };

  const status = getStatusStyle(scores.percentage);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      // Simulate download
      const element = document.createElement("a");
      const file = new Blob([JSON.stringify(data, null, 2)], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `${student.name.replace(/\s+/g, '_')}_EAPCET_Scorecard.json`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-12">
      {/* Official Scorecard Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card glow-border rounded-3xl p-6 shadow-premium relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary-blue via-teal to-purple" />
        
        {/* Certificate Sub-heading */}
        <div className="text-center mt-3 mb-6">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
            Academic Certification
          </span>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center justify-center gap-1.5">
            OFFICIAL SCORECARD
          </h2>
          <span className="inline-flex items-center gap-1 mt-2 text-[10px] font-bold text-slate-500 px-3 py-1 bg-brand-section rounded-full border border-slate-500/10">
            <CheckCircle2 size={10} className="text-mint" />
            AUTHENTICATED SECURE DATA
          </span>
        </div>

        {/* Student Profile Block */}
        <div className="flex flex-col sm:flex-row items-center gap-5 border-b border-slate-500/10 pb-6 mb-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary-blue/30 p-1 bg-white">
              <img
                src={student.photoUrl}
                alt={student.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-primary-blue text-white p-1 rounded-full border-2 border-white shadow-md">
              <AwardIcon size={12} />
            </div>
          </div>
          <div className="text-center sm:text-left flex-1 space-y-1">
            <h3 className="text-lg font-bold text-slate-900">{student.name}</h3>
            <p className="text-xs font-semibold text-slate-500">{student.branch}</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-1.5 text-left max-w-xs mx-auto sm:mx-0">
              <div>
                <span className="block text-[9px] font-bold text-slate-500 uppercase">Registration No.</span>
                <span className="text-xs font-bold text-primary-blue">{student.regNo}</span>
              </div>
              <div>
                <span className="block text-[9px] font-bold text-slate-500 uppercase">Hall Ticket Number</span>
                <span className="text-xs font-bold text-purple">{student.hallTicket}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stream Performance Banner */}
        <div className="flex flex-col items-center justify-center py-4 bg-brand-section/50 rounded-2xl border border-slate-500/5 mb-6">
          <div className="w-8 h-8 rounded-full bg-mint/10 text-mint flex items-center justify-center mb-1.5">
            <Award size={18} />
          </div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Performance Stream</div>
          <div className="text-lg font-black text-slate-900 mt-0.5">{status.label}</div>
          <div className="text-[10px] font-medium text-slate-500 mt-0.5">For Engineering Stream</div>
        </div>

        {/* Score Breakdown (Math, Physics, Chemistry) */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-slate-900 tracking-wider uppercase mb-3 px-1">Subject Breakdown</h4>
          
          {/* Math */}
          <div className="bg-white border border-slate-500/5 rounded-2xl p-4 shadow-sm relative overflow-hidden group hover:border-primary-blue/20 transition-all duration-300">
            <div className="absolute top-0 bottom-0 left-0 w-1 bg-primary-blue" />
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-xs font-bold text-slate-900 block">Mathematics</span>
                <span className="text-[9px] font-semibold text-slate-500">Subject Code: MAT</span>
              </div>
              <div className="text-right">
                <span className="text-base font-extrabold text-slate-900">{scores.mathematics.score}</span>
                <span className="text-xs text-slate-500 font-medium"> / {scores.mathematics.total}</span>
              </div>
            </div>
            <div className="w-full bg-brand-section rounded-full h-1.5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(scores.mathematics.score / scores.mathematics.total) * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="bg-primary-blue h-full rounded-full"
              />
            </div>
          </div>

          {/* Physics */}
          <div className="bg-white border border-slate-500/5 rounded-2xl p-4 shadow-sm relative overflow-hidden group hover:border-purple/20 transition-all duration-300">
            <div className="absolute top-0 bottom-0 left-0 w-1 bg-purple" />
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-xs font-bold text-slate-900 block">Physics</span>
                <span className="text-[9px] font-semibold text-slate-500">Subject Code: PHY</span>
              </div>
              <div className="text-right">
                <span className="text-base font-extrabold text-slate-900">{scores.physics.score}</span>
                <span className="text-xs text-slate-500 font-medium"> / {scores.physics.total}</span>
              </div>
            </div>
            <div className="w-full bg-brand-section rounded-full h-1.5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(scores.physics.score / scores.physics.total) * 100}%` }}
                transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
                className="bg-purple h-full rounded-full"
              />
            </div>
          </div>

          {/* Chemistry */}
          <div className="bg-white border border-slate-500/5 rounded-2xl p-4 shadow-sm relative overflow-hidden group hover:border-teal/20 transition-all duration-300">
            <div className="absolute top-0 bottom-0 left-0 w-1 bg-teal" />
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-xs font-bold text-slate-900 block">Chemistry</span>
                <span className="text-[9px] font-semibold text-slate-500">Subject Code: CHE</span>
              </div>
              <div className="text-right">
                <span className="text-base font-extrabold text-slate-900">{scores.chemistry.score}</span>
                <span className="text-xs text-slate-500 font-medium"> / {scores.chemistry.total}</span>
              </div>
            </div>
            <div className="w-full bg-brand-section rounded-full h-1.5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(scores.chemistry.score / scores.chemistry.total) * 100}%` }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                className="bg-teal h-full rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Final Aggregate Box */}
        <div className="mt-8 pt-6 border-t border-slate-500/10">
          <div className="bg-gradient-to-r from-primary-blue/5 via-teal/5 to-purple/5 border border-primary-blue/10 rounded-2xl p-6 text-center space-y-4">
            <div>
              <span className="text-[10px] font-extrabold text-primary-blue uppercase tracking-wider">Final Aggregate</span>
              <div className="text-3xl font-black text-slate-900 mt-1">
                {scores.totalScore} <span className="text-lg text-slate-500 font-semibold">/ {scores.maxScore}</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mt-2 max-w-md mx-auto">
                {scores.feedback}
              </p>
            </div>

            {/* Radial percentage gauge */}
            <div className="flex flex-col items-center justify-center pt-2">
              <div className="relative w-36 h-36 flex items-center justify-center">
                {/* SVG Radial Gauge */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r="60"
                    stroke="#F5F7FB"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <motion.circle
                    cx="72"
                    cy="72"
                    r="60"
                    stroke="#0FA9B8"
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 60}
                    initial={{ strokeDashoffset: 2 * Math.PI * 60 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 60 * (1 - scores.percentage / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    strokeLinecap="round"
                    className="drop-shadow-[0_0_8px_rgba(15,169,184,0.4)]"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-2xl font-black text-slate-900 block">{scores.percentage}%</span>
                  <span className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest block">Total Result</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Digital Signature & Certification */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-brand-section rounded-2xl border border-slate-500/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-900/5 flex items-center justify-center border border-slate-900/10">
              <ShieldCheck className="text-primary-blue" size={20} />
            </div>
            <div className="text-left">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Board Verification</span>
              <span className="text-xs font-bold text-slate-900">Official Digital Signature</span>
              <span className="text-[9px] font-semibold text-slate-500 block">EAPCET Board 2026</span>
            </div>
          </div>
          <div className="text-center sm:text-right text-[10px] text-slate-500 font-medium">
            Document ID: SCR-EAPC26-928372<br />
            Generated on: {student.testDate}
          </div>
        </div>

        {/* Download PDF button */}
        <div className="mt-6">
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={handleDownload}
            disabled={downloading}
            className="w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-premium hover:shadow-premium-hover transition-all duration-300 disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {downloading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>GENERATING SECURE PDF...</span>
              </span>
            ) : (
              <>
                <Download size={16} />
                <span>DOWNLOAD PDF SCORECARD</span>
              </>
            )}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default ScorecardTab;
