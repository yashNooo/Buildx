
import React, { useState } from 'react';
import { TripData } from '../types';
import { getGroundedAdvice } from '../services/gemini';

interface Props {
  data: TripData;
  insight: string;
  isThinking: boolean;
  onStartTrip: () => void;
}

const PreTripView: React.FC<Props> = ({ data, insight, isThinking, onStartTrip }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState<{text: string, links: any[]} | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    const res = await getGroundedAdvice(`Live status and booking options for: ${searchQuery} in the context of a trip to ${data.destination}`);
    setSearchResult(res);
    setIsSearching(false);
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center overflow-hidden border border-primary/20 rotate-3 shadow-inner">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="User" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] leading-none mb-1">Traveler</p>
            <h1 className="text-xl font-extrabold text-gray-900 leading-none">Hi, Alex</h1>
          </div>
        </div>
        <button className="w-11 h-11 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-gray-100 relative group">
          <span className="material-symbols-outlined text-gray-400 group-hover:text-primary transition-colors">notifications</span>
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </header>

      {/* Adaptive Dashboard Core */}
      <div className="relative w-full h-56 rounded-[2.5rem] overflow-hidden bg-[#111] shadow-2xl shadow-primary/20">
        <img 
          src={`https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80`} 
          className="absolute inset-0 w-full h-full object-cover opacity-60 scale-110 hover:scale-100 transition-transform duration-10000 ease-linear"
          alt="Destination"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        <div className="relative h-full flex flex-col justify-end p-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded-md bg-primary text-white text-[9px] font-black uppercase tracking-widest">Upcoming</span>
            <span className="text-white/60 text-[10px] font-bold">{data.startDate}</span>
          </div>
          <h2 className="text-4xl font-black tracking-tighter text-white uppercase italic leading-[0.9]">
            {data.destination} <span className="text-primary block not-italic leading-none text-2xl mt-1">Bound</span>
          </h2>
          <div className="flex items-center gap-4 mt-4">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-6 h-6 rounded-full border-2 border-black bg-gray-500 overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${i+10}`} alt="Friend" />
                </div>
              ))}
            </div>
            <p className="text-[11px] font-bold text-white/50 uppercase tracking-widest">+3 Traveling</p>
          </div>
        </div>
      </div>

      {/* Predictive Search Widget (Grounding) */}
      <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-gray-100 space-y-4">
        <div className="flex items-center gap-2 text-primary">
          <span className="material-symbols-outlined text-lg">travel_explore</span>
          <p className="text-[10px] font-black uppercase tracking-widest">Grounding Tool: Flights & Hotels</p>
        </div>
        <div className="relative">
          <input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search train timing or hotel name..."
            className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-4 pr-12 text-sm focus:ring-2 focus:ring-primary/20"
          />
          <button 
            onClick={handleSearch}
            disabled={isSearching}
            className="absolute right-2 top-2 w-9 h-9 bg-primary text-white rounded-xl flex items-center justify-center disabled:opacity-50 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-lg">{isSearching ? 'autorenew' : 'search'}</span>
          </button>
        </div>
        
        {searchResult && (
          <div className="mt-2 animate-in fade-in slide-in-from-top-2">
             <p className="text-xs text-gray-600 leading-relaxed mb-3">{searchResult.text}</p>
             <div className="flex flex-wrap gap-2">
                {searchResult.links.map((link: any, idx: number) => (
                  <a key={idx} href={link.uri} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-primary/5 border border-gray-100 rounded-xl text-[10px] font-bold text-primary transition-colors">
                    <span className="material-symbols-outlined text-xs">link</span>
                    {link.title.substring(0, 15)}...
                  </a>
                ))}
             </div>
          </div>
        )}
      </div>

      {/* AI Reasoning Module */}
      <div className="bg-primary text-white rounded-[2.5rem] p-8 shadow-2xl shadow-primary/30 relative overflow-hidden group">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-white text-[20px] animate-pulse">auto_awesome</span>
          </div>
          <span className="text-[11px] font-black tracking-[0.2em] uppercase text-white/70">Nomad Predictive Insight</span>
        </div>
        <div className="space-y-4">
          {isThinking ? (
            <div className="space-y-3">
              <div className="h-5 bg-white/10 rounded-lg w-full animate-pulse"></div>
              <div className="h-5 bg-white/10 rounded-lg w-[80%] animate-pulse"></div>
            </div>
          ) : (
            <p className="text-xl font-bold leading-tight tracking-tight">
              {insight}
            </p>
          )}
        </div>
        <div className="mt-8 flex gap-3">
          <button 
            onClick={onStartTrip} 
            className="flex-1 bg-white text-primary font-black py-4 rounded-[1.5rem] text-sm shadow-xl active:scale-95 transition-all uppercase tracking-widest"
          >
            Go Live
          </button>
          <button className="px-5 py-4 rounded-[1.5rem] bg-white/20 backdrop-blur-md border border-white/20 hover:bg-white/30 transition-colors">
            <span className="material-symbols-outlined text-white">more_horiz</span>
          </button>
        </div>
      </div>

      {/* Mini Tasks */}
      <section className="pb-8">
        <div className="flex items-center justify-between mb-4">
           <h3 className="text-lg font-black text-gray-900 tracking-tight">Preparation</h3>
           <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">3 Items</span>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {data.tasks.map(task => (
            <div key={task.id} className="min-w-[140px] bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col gap-3">
              <div className={`w-10 h-10 rounded-2xl ${task.color} flex items-center justify-center shadow-sm`}>
                <span className="material-symbols-outlined text-[20px]">{task.icon}</span>
              </div>
              <div>
                <p className="font-bold text-sm leading-tight">{task.title}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{task.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PreTripView;
