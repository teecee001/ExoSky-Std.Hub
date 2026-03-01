import React, { useState } from "react";
import { Swords, FileText, BrainCircuit, Play, ChevronRight, CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "../lib/utils";
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Quiz {
  id: number;
  title: string;
  questions: number;
  difficulty: string;
  score: number | null;
  data?: any;
}

const initialQuizzes: Quiz[] = [
  { id: 1, title: "Quantum Mechanics: Wave Functions", questions: 15, difficulty: "Hard", score: 85 },
  { id: 2, title: "React Hooks Fundamentals", questions: 10, difficulty: "Medium", score: null },
  { id: 3, title: "Calculus III: Vector Fields", questions: 20, difficulty: "Hard", score: null },
];

const cheatSheets = [
  { id: 1, title: "Thermodynamics Equations", type: "PDF" },
  { id: 2, title: "JavaScript Array Methods", type: "Interactive" },
];

export default function ExamWarRoom() {
  const [activeTab, setActiveTab] = useState<"quizzes" | "cheatsheets">("quizzes");
  const [quizzes, setQuizzes] = useState<Quiz[]>(initialQuizzes);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateQuiz = async () => {
    setIsGenerating(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Generate a new adaptive quiz based on recent topics (e.g., Computer Science or Physics). Include 5 questions.",
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Title of the quiz" },
              difficulty: { type: Type.STRING, description: "Difficulty level (Easy, Medium, Hard)" },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctAnswer: { type: Type.STRING },
                    explanation: { type: Type.STRING }
                  },
                  required: ["question", "options", "correctAnswer", "explanation"]
                }
              }
            },
            required: ["title", "difficulty", "questions"]
          }
        }
      });

      const data = JSON.parse(response.text || "{}");
      if (data.title) {
        setQuizzes(prev => [{
          id: Date.now(),
          title: data.title,
          questions: data.questions?.length || 5,
          difficulty: data.difficulty || "Medium",
          score: null,
          data
        }, ...prev]);
      }
    } catch (error) {
      console.error("Failed to generate quiz:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-6xl w-full mx-auto h-full flex flex-col">
      <div className="mb-6 md:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-1 md:mb-2 tracking-tight flex items-center gap-2 md:gap-3">
            <Swords className="w-6 h-6 md:w-8 md:h-8 text-red-500" />
            Exam War Room
          </h1>
          <p className="text-slate-400 text-sm md:text-lg">
            Adaptive quizzes and synthesized cheat sheets based on The Vault.
          </p>
        </div>
        
        <button 
          onClick={generateQuiz}
          disabled={isGenerating}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 disabled:bg-red-600/50 disabled:cursor-not-allowed text-white px-4 md:px-6 py-3 rounded-xl font-semibold transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)]"
        >
          {isGenerating ? <Loader2 className="w-4 h-4 md:w-5 md:h-5 animate-spin" /> : <BrainCircuit className="w-4 h-4 md:w-5 md:h-5" />}
          {isGenerating ? "Synthesizing..." : "Generate New Quiz"}
        </button>
      </div>

      <div className="flex gap-2 md:gap-4 mb-6 md:mb-8 border-b border-white/10 pb-px overflow-x-auto hide-scrollbar">
        <button
          onClick={() => setActiveTab("quizzes")}
          className={cn(
            "px-4 md:px-6 py-2 md:py-3 text-base md:text-lg font-medium border-b-2 transition-colors whitespace-nowrap",
            activeTab === "quizzes" ? "border-red-500 text-white" : "border-transparent text-slate-500 hover:text-slate-300"
          )}
        >
          Adaptive Quizzes
        </button>
        <button
          onClick={() => setActiveTab("cheatsheets")}
          className={cn(
            "px-4 md:px-6 py-2 md:py-3 text-base md:text-lg font-medium border-b-2 transition-colors whitespace-nowrap",
            activeTab === "cheatsheets" ? "border-blue-500 text-white" : "border-transparent text-slate-500 hover:text-slate-300"
          )}
        >
          Cheat Sheets
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-8">
        {activeTab === "quizzes" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {quizzes.map((quiz) => (
              <div key={quiz.id} className="bg-[#12141D]/80 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-3xl p-5 md:p-6 hover:border-red-500/30 transition-all group cursor-pointer flex flex-col">
                <div className="flex items-start justify-between mb-3 md:mb-4">
                  <div className={cn(
                    "px-2 md:px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider",
                    quiz.difficulty === "Hard" ? "bg-red-500/20 text-red-400" : 
                    quiz.difficulty === "Easy" ? "bg-emerald-500/20 text-emerald-400" :
                    "bg-amber-500/20 text-amber-400"
                  )}>
                    {quiz.difficulty}
                  </div>
                  {quiz.score !== null && (
                    <div className="flex items-center gap-1 text-emerald-400 text-xs md:text-sm font-bold">
                      <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4" />
                      {quiz.score}%
                    </div>
                  )}
                </div>
                
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors">
                  {quiz.title}
                </h3>
                <p className="text-slate-400 text-xs md:text-sm mb-4 md:mb-6 flex-1">
                  {quiz.questions} questions • Adaptive difficulty
                </p>
                
                <button className="w-full py-2.5 md:py-3 rounded-xl bg-white/5 hover:bg-red-500/20 text-white text-sm md:text-base font-medium flex items-center justify-center gap-2 transition-colors group-hover:border-red-500/50 border border-transparent">
                  {quiz.score !== null ? "Retake Quiz" : "Start Quiz"}
                  <Play className="w-3.5 h-3.5 md:w-4 md:h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "cheatsheets" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {cheatSheets.map((sheet) => (
              <div key={sheet.id} className="bg-[#12141D]/80 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-3xl p-4 md:p-6 flex items-center gap-4 md:gap-6 hover:border-blue-500/30 transition-all cursor-pointer group">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-blue-500/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <FileText className="w-6 h-6 md:w-8 md:h-8 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                    {sheet.title}
                  </h3>
                  <p className="text-slate-400 text-xs md:text-sm">
                    {sheet.type} Format
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-slate-600 group-hover:text-blue-400 transition-colors" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
