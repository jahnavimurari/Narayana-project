import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BarChart3, Shield, Award, GraduationCap, Flame, ArrowRight } from 'lucide-react';
import InputForm from './components/InputForm';
import DashboardLayout from './components/DashboardLayout';
import ScorecardTab from './components/ScorecardTab';
import PredictorTab from './components/PredictorTab';
import AnalyticsTab from './components/AnalyticsTab';
import ProfileTab from './components/ProfileTab';
import { fetchResult, MOCK_RESULT_DATA } from './api';

function App() {
  const [resultLoaded, setResultLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState('scorecard');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const handleAnalyze = async (regno, hallticket) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetchResult(regno, hallticket);
      setData(response.data);
      setResultLoaded(true);
      setActiveTab('scorecard');
    } catch (err) {
      console.error("API Error: ", err);
      // Detailed error messages based on failure type
      const errMsg = err.response?.data?.message || err.message || "Failed to establish connection to localhost:5000.";
      setError(`${errMsg}. (Note: If the server is not running, click 'Explore Demo Dashboard' to test the premium UI)`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseDemo = () => {
    setIsLoading(true);
    setError(null);
    // Simulate minor loading delay for UX realism
    setTimeout(() => {
      setData(MOCK_RESULT_DATA);
      setResultLoaded(true);
      setActiveTab('scorecard');
      setIsLoading(false);
    }, 800);
  };

  const handleLogout = () => {
    setResultLoaded(false);
    setData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen text-slate-900 bg-mesh select-none font-sans relative overflow-x-hidden">
      {/* Decorative Floating Background Shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-primary-blue/5 to-purple/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-teal/5 to-mint/5 blur-3xl pointer-events-none" />

      <AnimatePresence mode="wait">
        {!resultLoaded ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col min-h-screen relative z-10"
          >
            {/* Header bar on Landing */}
            <header className="px-6 py-4 flex items-center justify-between border-b border-slate-500/5 backdrop-blur-sm bg-white/30 max-w-6xl w-full mx-auto rounded-b-2xl">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-primary-blue to-purple flex items-center justify-center text-white font-bold text-xs shadow-sm">
                  EA
                </div>
                <span className="font-extrabold text-xs md:text-sm tracking-tight text-slate-900">
                  EAPCET Result Analyzer
                </span>
              </div>
              <span className="text-[10px] font-bold text-slate-500 bg-brand-section border border-slate-500/10 px-3 py-1 rounded-full">
                Admission Year 2026
              </span>
            </header>

            {/* Split Landing Content for Desktop, Center for Mobile */}
            <div className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 grid lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Title & Animated Preview */}
              <div className="lg:col-span-7 text-left space-y-8 order-2 lg:order-1">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-purple/10 text-purple border border-purple/10 uppercase tracking-widest">
                    <Flame size={12} className="text-purple animate-pulse" />
                    AI Driven Counseling Tool
                  </span>
                  
                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
                    Analyze Your EAPCET Score <span className="text-gradient-primary">Like Never Before.</span>
                  </h1>
                  
                  <p className="text-sm md:text-base text-slate-500 max-w-lg leading-relaxed font-medium">
                    Instantly retrieve your scorecard and examine customized parameters, state ranks, percentiles, subject mastery metrics, and Tier-1 college eligibility.
                  </p>
                </div>

                {/* Mock dashboard interactive preview card */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="glass-card glow-border rounded-3xl p-6 shadow-premium relative overflow-hidden hidden md:block max-w-md animate-float"
                >
                  <div className="absolute top-2 right-4 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  </div>
                  <div className="flex items-center gap-3 mb-5 border-b border-slate-500/5 pb-4">
                    <div className="w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Diagnostics Panel</span>
                      <span className="text-xs font-black text-slate-950">Engineering Stream Matcher</span>
                    </div>
                  </div>

                  {/* Micro stats inside preview */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-brand-section/55 p-3 rounded-2xl border border-slate-500/5 text-center">
                      <span className="text-[9px] font-semibold text-slate-500 block">Marks Predictor</span>
                      <span className="text-xs font-bold text-slate-900">141 / 160</span>
                    </div>
                    <div className="bg-brand-section/55 p-3 rounded-2xl border border-slate-500/5 text-center">
                      <span className="text-[9px] font-semibold text-slate-500 block">AI State Rank</span>
                      <span className="text-xs font-bold text-purple">#412</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[10px] text-slate-500 font-bold px-1">
                    <span>JNTU College Match Rate</span>
                    <span className="text-mint">98.5% Highly Probable</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1 mt-1.5 overflow-hidden">
                    <div className="bg-mint h-full rounded-full w-[92.5%]" />
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Premium Input Form */}
              <div className="lg:col-span-5 order-1 lg:order-2">
                <InputForm
                  onAnalyze={handleAnalyze}
                  isLoading={isLoading}
                  error={error}
                  onUseDemo={handleUseDemo}
                />
              </div>
            </div>
            
            {/* Footer on landing */}
            <footer className="py-6 text-center border-t border-slate-500/5 text-[10px] font-semibold text-slate-500 tracking-wider">
              &copy; 2026 EAPCET RESULT ANALYTICS PORTAL. SECURED WITH AES-256 ENCRYPTION.
            </footer>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <DashboardLayout
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onLogout={handleLogout}
              data={data}
            >
              {/* Tab Router Panels */}
              <AnimatePresence mode="wait">
                {activeTab === 'scorecard' && (
                  <motion.div
                    key="scorecard"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ScorecardTab data={data} />
                  </motion.div>
                )}
                {activeTab === 'predictor' && (
                  <motion.div
                    key="predictor"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <PredictorTab data={data} />
                  </motion.div>
                )}
                {activeTab === 'analytics' && (
                  <motion.div
                    key="analytics"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AnalyticsTab data={data} />
                  </motion.div>
                )}
                {activeTab === 'profile' && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProfileTab data={data} />
                  </motion.div>
                )}
              </AnimatePresence>
            </DashboardLayout>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
