import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Share2, Edit3, Settings, Bell, Shield, Eye, Bookmark, ChevronRight, FileSpreadsheet, Check } from 'lucide-react';

const ProfileTab = ({ data }) => {
  const { student, applicationStatus } = data;
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(`Check out my EAPCET 2026 Scorecard: Total Score ${data.scores.totalScore}/160 (${data.scores.percentage}%)!`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-12">
      {/* Student Detail Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card glow-border rounded-3xl p-6 shadow-premium relative overflow-hidden"
      >
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary-blue/30 p-1 bg-white">
              <img
                src={student.photoUrl}
                alt={student.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-mint text-white flex items-center justify-center border-2 border-white shadow-md">
              <Check size={12} strokeWidth={3} />
            </div>
          </div>

          <h2 className="text-xl font-extrabold text-slate-900">{student.name}</h2>
          <span className="text-xs font-semibold text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full border border-primary-blue/10 mt-1.5">
            {student.regNo}
          </span>

          {/* Contact Details */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-500/10 text-left text-xs">
            <div className="flex items-center gap-2.5 text-slate-500 bg-brand-section/55 p-3 rounded-2xl border border-slate-500/5">
              <Mail size={15} className="text-primary-blue shrink-0" />
              <span className="truncate">{student.email}</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-500 bg-brand-section/55 p-3 rounded-2xl border border-slate-500/5">
              <Phone size={15} className="text-purple shrink-0" />
              <span>{student.phone}</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-500 bg-brand-section/55 p-3 rounded-2xl border border-slate-500/5 sm:col-span-2">
              <MapPin size={15} className="text-teal shrink-0" />
              <span>Region: Andhra Pradesh (AU/OU Area) - stream: {student.branch}</span>
            </div>
          </div>

          {/* Profile Actions */}
          <div className="w-full grid grid-cols-2 gap-3 mt-5">
            <motion.button
              whileTap={{ scale: 0.98 }}
              className="py-3 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm hover:bg-slate-800 transition-colors"
            >
              <Edit3 size={13} />
              <span>Edit Profile</span>
            </motion.button>
            
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleShare}
              className="py-3 rounded-full bg-brand-section text-slate-900 border border-slate-500/10 hover:border-slate-500/20 font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              <Share2 size={13} className="text-slate-500" />
              <span>{copied ? 'Copied Stats!' : 'Share Stats'}</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Application Status Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-3xl p-6 shadow-premium"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Application Status</h3>
          <span className="text-[9px] font-extrabold text-mint bg-mint/10 border border-mint/20 px-2 py-0.5 rounded-full">Active Admission</span>
        </div>

        {/* Vertical timeline matching mobile look */}
        <div className="relative pl-6 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
          {applicationStatus.map((step, idx) => {
            const isCompleted = step.status === 'completed';
            const isInProgress = step.status === 'in-progress';
            
            return (
              <div key={step.step} className="relative text-left">
                {/* Bullet */}
                <div
                  className={`absolute -left-[21px] top-0.5 w-[12px] h-[12px] rounded-full border-2 bg-white flex items-center justify-center z-10 transition-colors duration-500 ${
                    isCompleted
                      ? 'border-mint bg-mint'
                      : isInProgress
                      ? 'border-primary-blue bg-white animate-pulse'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {isCompleted && (
                    <div className="w-1 h-1 bg-white rounded-full" />
                  )}
                  {isInProgress && (
                    <div className="w-1.5 h-1.5 bg-primary-blue rounded-full" />
                  )}
                </div>

                {/* Content */}
                <div className="flex justify-between items-start pl-2">
                  <div>
                    <h4 className={`text-xs font-bold ${isCompleted ? 'text-slate-900' : isInProgress ? 'text-primary-blue' : 'text-slate-500'}`}>
                      {step.name}
                    </h4>
                    <span className="text-[9px] font-semibold text-slate-500 block mt-0.5">{step.date}</span>
                  </div>
                  <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                    isCompleted
                      ? 'text-mint border-mint/20 bg-mint/5'
                      : isInProgress
                      ? 'text-primary-blue border-primary-blue/20 bg-primary-blue/5'
                      : 'text-slate-500 border-slate-300/20 bg-slate-50'
                  }`}>
                    {step.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Settings list */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card rounded-3xl p-6 shadow-premium space-y-4"
      >
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider px-1">Settings</h3>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3.5 bg-brand-section/55 border border-slate-500/5 hover:border-slate-500/10 rounded-2xl cursor-pointer group transition-all">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-primary-blue/5 text-primary-blue flex items-center justify-center">
                <Bell size={15} />
              </div>
              <span className="text-xs font-bold text-slate-900">Notifications</span>
            </div>
            <ChevronRight size={14} className="text-slate-500 group-hover:translate-x-0.5 transition-transform" />
          </div>

          <div className="flex items-center justify-between p-3.5 bg-brand-section/55 border border-slate-500/5 hover:border-slate-500/10 rounded-2xl cursor-pointer group transition-all">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-purple/5 text-purple flex items-center justify-center">
                <Shield size={15} />
              </div>
              <span className="text-xs font-bold text-slate-900">Privacy & Security</span>
            </div>
            <ChevronRight size={14} className="text-slate-500 group-hover:translate-x-0.5 transition-transform" />
          </div>

          <div className="flex items-center justify-between p-3.5 bg-brand-section/55 border border-slate-500/5 hover:border-slate-500/10 rounded-2xl cursor-pointer group transition-all">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-teal/5 text-teal flex items-center justify-center">
                <Eye size={15} />
              </div>
              <span className="text-xs font-bold text-slate-900">Interface Theme</span>
            </div>
            <span className="text-[10px] font-bold text-slate-500 bg-brand-section border border-slate-500/10 px-2 py-0.5 rounded-full">Light</span>
          </div>
        </div>
      </motion.div>

      {/* Saved Scorecards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-3xl p-6 shadow-premium space-y-4"
      >
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Saved Scorecards</h3>
          <span className="text-[10px] font-bold text-primary-blue hover:underline cursor-pointer">View All</span>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-white border border-slate-500/5 rounded-2xl hover:border-primary-blue/10 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-900/5 text-slate-900 flex items-center justify-center">
                <Bookmark size={15} />
              </div>
              <div className="text-left">
                <span className="text-xs font-bold text-slate-900 block">Mock Test 03</span>
                <span className="text-[9px] font-semibold text-slate-500">Grand Finale Prep</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-black text-slate-900">90.6%</span>
              <span className="text-[9px] font-semibold text-slate-500 block">Score: 145/160</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-white border border-slate-500/5 rounded-2xl hover:border-primary-blue/10 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-900/5 text-slate-900 flex items-center justify-center">
                <Bookmark size={15} />
              </div>
              <div className="text-left">
                <span className="text-xs font-bold text-slate-900 block">Mock Test 02</span>
                <span className="text-[9px] font-semibold text-slate-500">Subject Booster Vigils</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-black text-slate-900">82.5%</span>
              <span className="text-[9px] font-semibold text-slate-500 block">Score: 132/160</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfileTab;
