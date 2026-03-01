import React from "react";
import { format, addDays, startOfWeek } from "date-fns";
import { Calendar as CalendarIcon, Flag, Zap } from "lucide-react";

const events = [
  { date: addDays(new Date(), 2), type: "exam", title: "Quantum Physics Midterm" },
  { date: addDays(new Date(), 5), type: "sprint", title: "React Hooks Deep Dive" },
  { date: addDays(new Date(), 12), type: "exam", title: "Calculus III Final" },
];

export default function VictoryMap() {
  const startDate = startOfWeek(new Date());
  const days = Array.from({ length: 14 }).map((_, i) => addDays(startDate, i));

  return (
    <div className="max-w-6xl w-full mx-auto h-full flex flex-col">
      <div className="mb-6 md:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">Victory Map</h1>
          <p className="text-slate-400 text-base md:text-lg">
            Your automated study schedule and exam timeline.
          </p>
        </div>
        <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl text-slate-300 transition-colors">
          <CalendarIcon className="w-4 h-4" />
          Sync with Calendar
        </button>
      </div>

      <div className="flex-1 bg-[#12141D]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-4 md:p-8 overflow-hidden flex flex-col">
        <div className="overflow-x-auto flex-1 flex flex-col">
          <div className="min-w-[800px] flex-1 flex flex-col">
            <div className="grid grid-cols-7 gap-2 md:gap-4 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-xs md:text-sm font-medium text-slate-500 uppercase tracking-wider">
                  {day}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-2 md:gap-4 flex-1">
              {days.map((day, i) => {
                const dayEvents = events.filter(e => format(e.date, 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd'));
                const isToday = format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
                
                return (
                  <div 
                    key={i} 
                    className={`min-h-[100px] md:min-h-[120px] rounded-xl md:rounded-2xl p-2 md:p-3 border transition-colors ${
                      isToday 
                        ? "bg-blue-500/10 border-blue-500/50" 
                        : "bg-white/5 border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className={`text-xs md:text-sm font-semibold mb-2 ${isToday ? "text-blue-400" : "text-slate-400"}`}>
                      {format(day, 'd')}
                    </div>
                    
                    <div className="space-y-1 md:space-y-2">
                      {dayEvents.map((event, j) => (
                        <div 
                          key={j}
                          className={`text-[10px] md:text-xs p-1.5 md:p-2 rounded-md md:rounded-lg flex items-start gap-1 md:gap-2 ${
                            event.type === 'exam' 
                              ? "bg-red-500/20 text-red-300 border border-red-500/20" 
                              : "bg-amber-500/20 text-amber-300 border border-amber-500/20"
                          }`}
                        >
                          {event.type === 'exam' ? <Flag className="w-2.5 h-2.5 md:w-3 md:h-3 mt-0.5 flex-shrink-0" /> : <Zap className="w-2.5 h-2.5 md:w-3 md:h-3 mt-0.5 flex-shrink-0" />}
                          <span className="font-medium leading-tight line-clamp-2 md:line-clamp-none">{event.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
