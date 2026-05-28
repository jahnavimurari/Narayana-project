import React from 'react';
import { motion } from 'framer-motion';
import { LogOut, Award, Sparkles, BarChart3, User, Calendar, Home } from 'lucide-react';

const DashboardLayout = ({ activeTab, setActiveTab, onLogout, data, children }) => {
  const { student } = data;

  const tabs = [
    { id: 'scorecard', name: 'Scorecard', icon: Award },
    { id: 'predictor', name: 'Predictor', icon: Sparkles },
    { id: 'analytics', name: 'Analytics', icon: BarChart3 },
    { id: 'profile', name: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-brand-section flex flex-col pb-24 md:pb-6">
      {/* Desktop & Tablet Top Header */}
      <header className="sticky top-0 z-40 bg-white/75 backdrop-blur-md border-b border-slate-500/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-blue to-purple flex items-center justify-center text-white font-black text-sm shadow-md">
              E
            </div>
            <div>
              <span className="font-extrabold text-slate-900 tracking-tight text-sm md:text-base block">EAPCET Result Analyzer</span>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block -mt-0.5">Performance Diagnostics</span>
            </div>
          </div>

          {/* Desktop Inline Navigation */}
          <nav className="hidden md:flex items-center bg-brand-section/80 border border-slate-500/5 rounded-full p-1 relative">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-5 py-2 rounded-full text-xs font-extrabold flex items-center gap-2 transition-colors duration-300 z-10 ${
                    isActive ? 'text-white' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Icon size={14} />
                  <span>{tab.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="desktopTabActive"
                      className="absolute inset-0 bg-slate-900 rounded-full -z-10 shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* User profile widget & reset button */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 pl-3 border-l border-slate-500/10">
              <img
                src={student.photoUrl}
                alt={student.name}
                className="w-8 h-8 rounded-full border border-slate-500/10 object-cover"
              />
              <div className="hidden sm:block text-left">
                <span className="text-xs font-bold text-slate-900 block leading-tight">{student.name}</span>
                <span className="text-[9px] font-semibold text-slate-500 block">Candidate</span>
              </div>
            </div>
            
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onLogout}
              className="p-2 rounded-full hover:bg-slate-500/10 text-slate-500 hover:text-slate-900 transition-colors"
              title="Logout / Change Candidate"
            >
              <LogOut size={16} />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 pt-6 relative">
        {children}
      </main>

      {/* Mobile Sticky Bottom Navigation */}
      <div className="md:hidden fixed bottom-6 left-4 right-4 z-40">
        <div className="bg-white/90 backdrop-blur-md border border-slate-500/10 rounded-full px-4 py-2.5 shadow-premium flex justify-around items-center max-w-md mx-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex flex-col items-center gap-1 py-1 px-3.5 group"
              >
                <div
                  className={`p-1.5 rounded-full transition-all duration-300 relative ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-500 group-hover:text-slate-900'
                  }`}
                >
                  <Icon size={18} className="relative z-10" />
                  {isActive && (
                    <motion.div
                      layoutId="mobileTabActive"
                      className="absolute inset-0 bg-slate-900 rounded-full shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </div>
                <span
                  className={`text-[9px] font-bold tracking-wider ${
                    isActive ? 'text-slate-900 font-extrabold' : 'text-slate-500'
                  }`}
                >
                  {tab.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
