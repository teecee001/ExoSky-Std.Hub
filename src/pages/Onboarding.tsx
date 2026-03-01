import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CheckCircle2, User, BookOpen, Brain, Target } from "lucide-react";
import { cn } from "../lib/utils";

const steps = [
  { id: "identity", title: "Identity", icon: User },
  { id: "academic", title: "Academic Profile", icon: BookOpen },
  { id: "style", title: "Learning Style", icon: Brain },
  { id: "goals", title: "Mission Goals", icon: Target },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    major: "",
    grade: "",
    learningStyle: "",
    goals: "",
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Complete onboarding
      console.log("Onboarding complete:", formData);
    }
  };

  return (
    <div className="max-w-3xl w-full mx-auto mt-4 md:mt-12 flex-1 flex flex-col">
      <div className="mb-8 md:mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 md:mb-4 tracking-tight">
          Welcome to ExoSky
        </h1>
        <p className="text-slate-400 text-base md:text-lg">
          Let's calibrate your academic trajectory.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center justify-between mb-8 md:mb-12 relative px-2 md:px-0">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white/5 rounded-full" />
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-500 rounded-full transition-all duration-500"
          style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
        />
        
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          
          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-2 md:gap-3">
              <div 
                className={cn(
                  "w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 border-2",
                  isActive ? "bg-blue-500 border-blue-400 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]" :
                  isCompleted ? "bg-blue-500/20 border-blue-500/50 text-blue-400" :
                  "bg-[#1A1D27] border-white/10 text-slate-500"
                )}
              >
                {isCompleted ? <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6" /> : <step.icon className="w-4 h-4 md:w-5 md:h-5" />}
              </div>
              <span className={cn(
                "text-xs md:text-sm font-medium transition-colors hidden sm:block",
                isActive ? "text-blue-400" :
                isCompleted ? "text-slate-300" :
                "text-slate-600"
              )}>
                {step.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Form Area */}
      <div className="bg-[#12141D]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col justify-center min-h-[250px] md:min-h-[300px]"
          >
            {currentStep === 0 && (
              <div className="space-y-4 md:space-y-6">
                <h2 className="text-xl md:text-2xl font-semibold text-white">What should we call you?</h2>
                <input
                  type="text"
                  placeholder="Enter your name..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:px-6 md:py-4 text-base md:text-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-4 md:space-y-6">
                <h2 className="text-xl md:text-2xl font-semibold text-white">What is your academic focus?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Major / Field of Study"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:px-6 md:py-4 text-base md:text-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    value={formData.major}
                    onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Current Grade / Year"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:px-6 md:py-4 text-base md:text-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4 md:space-y-6">
                <h2 className="text-xl md:text-2xl font-semibold text-white">How do you learn best?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                  {['Visual', 'Auditory', 'Kinesthetic'].map((style) => (
                    <button
                      key={style}
                      onClick={() => setFormData({ ...formData, learningStyle: style })}
                      className={cn(
                        "p-4 md:p-6 rounded-xl border transition-all text-left",
                        formData.learningStyle === style
                          ? "bg-blue-500/20 border-blue-500 text-white"
                          : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-slate-200"
                      )}
                    >
                      <div className="font-semibold text-base md:text-lg mb-1 md:mb-2">{style}</div>
                      <div className="text-xs md:text-sm opacity-70">
                        {style === 'Visual' && "Images, diagrams, and spatial understanding."}
                        {style === 'Auditory' && "Listening, speaking, and sound."}
                        {style === 'Kinesthetic' && "Hands-on experience and physical activities."}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4 md:space-y-6">
                <h2 className="text-xl md:text-2xl font-semibold text-white">What are your goals for this semester?</h2>
                <textarea
                  placeholder="E.g., Ace my Quantum Physics final, understand React hooks deeply..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:px-6 md:py-4 text-base md:text-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all min-h-[120px] md:min-h-[150px] resize-none"
                  value={formData.goals}
                  onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 md:mt-8 flex justify-end">
          <button
            onClick={handleNext}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 md:px-8 md:py-4 rounded-xl font-semibold transition-all hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
          >
            {currentStep === steps.length - 1 ? "Initialize Profile" : "Continue"}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
