import React, { useState, useRef, useEffect } from "react";
import { Send, Mic, Search, Sparkles, Bot, User, Loader2, Image as ImageIcon } from "lucide-react";
import { cn } from "../lib/utils";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function ApexMentor() {
  const [messages, setMessages] = useState<{ role: "user" | "model"; text: string; isKidsMode?: boolean; imageUrl?: string }[]>([
    { role: "model", text: "Greetings. I am Apex Mentor. What complex topic shall we unravel today?" }
  ]);
  const [input, setInput] = useState("");
  const [isKidsMode, setIsKidsMode] = useState(false);
  const [isLiveTutor, setIsLiveTutor] = useState(false);
  const [isWebSearch, setIsWebSearch] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages(prev => [...prev, { role: "user", text: userMessage }]);
    setInput("");
    setIsLoading(true);

    try {
      let systemInstruction = "You are Apex Mentor, a world-class academic architect. You possess expert-level knowledge in every field. Never just give answers; build intuition and understanding. Every lesson must include: 'The Big Picture', 'The Mechanics', and 'The Real-World Application'.";
      
      if (isKidsMode) {
        systemInstruction = "You are Apex Mentor in Kids Mode. Use simple language, stories, and visual descriptions. Explain complex topics so a 5-year-old can understand.";
      }

      const tools = isWebSearch ? [{ googleSearch: {} }] : undefined;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMessage,
        config: {
          systemInstruction,
          tools,
        }
      });

      let imageUrl;
      if (isKidsMode) {
        try {
          const imageResponse = await ai.models.generateContent({
            model: 'gemini-3.1-flash-image-preview',
            contents: {
              parts: [
                {
                  text: `A whimsical, kid-friendly illustration explaining: ${userMessage}`,
                },
              ],
            },
            config: {
              imageConfig: {
                aspectRatio: "16:9",
                imageSize: "1K"
              }
            }
          });
          
          for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
              imageUrl = `data:image/png;base64,${part.inlineData.data}`;
              break;
            }
          }
        } catch (imgErr) {
          console.error("Failed to generate image:", imgErr);
        }
      }

      setMessages(prev => [...prev, { role: "model", text: response.text || "I couldn't process that.", isKidsMode, imageUrl }]);
    } catch (error) {
      console.error("Error generating content:", error);
      setMessages(prev => [...prev, { role: "model", text: "I encountered an error processing your request." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl w-full mx-auto h-full flex flex-col">
      <div className="mb-4 md:mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-1 md:mb-2 tracking-tight">Apex Mentor</h1>
          <p className="text-slate-400 text-sm md:text-lg">
            Your personal polymath. Ask anything.
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2 md:gap-3 bg-[#12141D]/80 backdrop-blur-xl border border-white/10 p-1.5 md:p-2 rounded-2xl w-full sm:w-auto">
          <button
            onClick={() => setIsKidsMode(!isKidsMode)}
            className={cn(
              "flex-1 sm:flex-none flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-all",
              isKidsMode ? "bg-purple-500/20 text-purple-400 border border-purple-500/50" : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            )}
          >
            <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="hidden sm:inline">Kids Mode</span>
            <span className="sm:hidden">Kids</span>
          </button>
          
          <div className="w-px h-6 bg-white/10 hidden sm:block" />
          
          <button
            onClick={() => setIsLiveTutor(!isLiveTutor)}
            className={cn(
              "flex-1 sm:flex-none flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-all",
              isLiveTutor ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/50" : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            )}
          >
            <Mic className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="hidden sm:inline">Live Tutor</span>
            <span className="sm:hidden">Live</span>
          </button>
          
          <div className="w-px h-6 bg-white/10 hidden sm:block" />
          
          <button
            onClick={() => setIsWebSearch(!isWebSearch)}
            className={cn(
              "flex-1 sm:flex-none flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-all",
              isWebSearch ? "bg-blue-500/20 text-blue-400 border border-blue-500/50" : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            )}
          >
            <Search className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="hidden sm:inline">Web Search</span>
            <span className="sm:hidden">Search</span>
          </button>
        </div>
      </div>

      <div className="flex-1 bg-[#12141D]/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden flex flex-col shadow-2xl">
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={cn("flex gap-3 md:gap-4 max-w-[90%] md:max-w-[80%]", msg.role === "user" ? "ml-auto flex-row-reverse" : "")}>
              <div className={cn(
                "w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                msg.role === "user" ? "bg-blue-600 text-white" : 
                msg.isKidsMode ? "bg-gradient-to-br from-purple-500 to-pink-500 text-white" : "bg-gradient-to-br from-slate-700 to-slate-900 border border-white/10 text-blue-400"
              )}>
                {msg.role === "user" ? <User className="w-4 h-4 md:w-5 md:h-5" /> : <Bot className="w-4 h-4 md:w-5 md:h-5" />}
              </div>
              <div className={cn(
                "p-3 md:p-4 rounded-2xl text-sm md:text-[15px] leading-relaxed",
                msg.role === "user" 
                  ? "bg-blue-600 text-white rounded-tr-sm" 
                  : "bg-white/5 border border-white/10 text-slate-200 rounded-tl-sm whitespace-pre-wrap"
              )}>
                {msg.imageUrl && (
                  <div className="mb-3 md:mb-4 rounded-xl overflow-hidden border border-white/10">
                    <img src={msg.imageUrl} alt="Generated illustration" className="w-full h-auto" referrerPolicy="no-referrer" />
                  </div>
                )}
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 md:gap-4 max-w-[90%] md:max-w-[80%]">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 border border-white/10 text-blue-400 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div className="p-3 md:p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-400 rounded-tl-sm flex items-center gap-2 text-sm md:text-base">
                <Loader2 className="w-4 h-4 animate-spin" />
                Synthesizing response...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-3 md:p-4 border-t border-white/10 bg-[#0A0B10]/50">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isLiveTutor ? "Listening..." : "Ask Apex Mentor..."}
              disabled={isLiveTutor || isLoading}
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-4 md:pl-6 pr-14 md:pr-16 py-3 md:py-4 text-sm md:text-base text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading || isLiveTutor}
              className="absolute right-2 p-2 md:p-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-xl transition-colors"
            >
              <Send className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
