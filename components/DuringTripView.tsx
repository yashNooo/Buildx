
import React, { useState, useEffect } from 'react';
import { TripData } from '../types';

interface Props {
  data: TripData;
  insight: string;
  isThinking: boolean;
  onEndTrip: () => void;
}

const DuringTripView: React.FC<Props> = ({ data, insight, isThinking, onEndTrip }) => {
  const currentActivity = data.itinerary.find(a => a.status === 'current');
  const upcomingActivity = data.itinerary.find(a => a.status === 'upcoming');
  const [pulseColor, setPulseColor] = useState('bg-green-400');

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseColor(prev => prev === 'bg-green-400' ? 'bg-green-500' : 'bg-green-400');
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col min-h-screen animate-in fade-in slide-in-from-right-6 duration-700">
      {/* Immersive Header */}
      <header className="bg-[#1a1a1a] pt-14 pb-12 px-8 rounded-b-[3.5rem] shadow-2xl relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-secondary/20 rounded-full blur-[80px]"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>
        
        <div className="flex justify-between items-start mb-8 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-2 h-2 ${pulseColor} rounded-full shadow-[0_0_8px_rgba(74,222,128,0.5)] transition-colors duration-1000`}></span>
              <span className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em]">Live Journey</span>
            </div>
            <h1 className="text-white text-3xl font-black tracking-tighter leading-none italic uppercase">
              Tokyo <span className="text-secondary not-italic">Day 3</span>
            </h1>
          </div>
          <div className="p-1 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-xl">
             <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=Alex" className="w-10 h-10 rounded-xl" alt="Pfp" />
          </div>
        </div>

        {/* Dynamic Budget Tracker */}
        <div className="bg-white/5 border border-white/10 rounded-[2rem] p-5 backdrop-blur-md relative z-10">
          <div className="flex justify-between items-center mb-3">
             <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Budget Status</p>
             <p className="text-white text-xs font-bold">${data.spent} <span className="text-white/30">/ ${data.budget}</span></p>
          </div>
          <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden">
             <div className="h-full bg-gradient-to-r from-secondary to-orange-400 w-[62%] rounded-full shadow-[0_0_12px_rgba(242,139,13,0.3)]"></div>
          </div>
        </div>
      </header>

      <main className="flex-1 -mt-8 px-6 space-y-6 pb-24">
        {/* Predictive Activity Card */}
        <section className="bg-white rounded-[2.5rem] shadow-2xl shadow-black/5 overflow-hidden border border-gray-100 group">
          <div className="relative h-52 w-full overflow-hidden">
            <img 
              src={currentActivity?.image || "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80"} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              alt="Location" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent"></div>
            <div className="absolute top-4 left-4">
               <div className="bg-secondary px-3 py-1 rounded-full text-[9px] font-black text-white uppercase tracking-widest shadow-lg">Current Activity</div>
            </div>
            <div className="absolute bottom-6 left-6">
              <h3 className="text-white text-3xl font-black tracking-tighter italic leading-none">{currentActivity?.title}</h3>
              <div className="flex items-center gap-2 mt-2 text-white/70">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                <span className="text-[11px] font-bold uppercase tracking-widest">{currentActivity?.location}</span>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-center">
              <div className="flex-1">
                <p className="text-gray-400 text-xs font-bold italic mb-3">"{currentActivity?.description}"</p>
                <div className="flex gap-4">
                  <div className="flex items-center gap-1.5 text-primary">
                    <span className="material-symbols-outlined text-lg">directions_train</span>
                    <span className="text-[10px] font-black uppercase">On Time</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <span className="material-symbols-outlined text-lg">group</span>
                    <span className="text-[10px] font-black uppercase">Normal</span>
                  </div>
                </div>
              </div>
              <button className="bg-black text-white p-4 rounded-2xl shadow-xl active:scale-95 transition-all">
                <span className="material-symbols-outlined text-xl">near_me</span>
              </button>
            </div>
          </div>
        </section>

        {/* Adaptive Reasoning Widget */}
        <section className="space-y-4">
           <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-gray-900 tracking-tight italic uppercase">Nomad Engine</h2>
              <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-600 text-[9px] font-bold uppercase">Optimized</span>
           </div>

          {/* Predictive Adaptation Card */}
          <div className="bg-emerald-50/50 p-6 rounded-[2rem] border border-emerald-100 relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 text-emerald-100 material-symbols-outlined text-[100px] opacity-30 rotate-12 group-hover:rotate-0 transition-transform">verified</div>
            <div className="flex items-start gap-4 relative z-10">
                <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-emerald-200">
                  <span className="material-symbols-outlined text-white text-xl">psychology</span>
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-black text-emerald-600 mb-1 uppercase tracking-widest">Active Reasoning Output</p>
                  {isThinking ? (
                    <div className="space-y-2">
                       <div className="h-3 bg-emerald-100 rounded-full w-full animate-pulse"></div>
                       <div className="h-3 bg-emerald-100 rounded-full w-[60%] animate-pulse"></div>
                    </div>
                  ) : (
                    <p className="text-sm font-bold text-gray-800 leading-snug">{insight}</p>
                  )}
                  <p className="mt-3 text-[10px] text-emerald-600/70 font-bold uppercase flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">info</span>
                    Adapted to local train delays
                  </p>
                </div>
            </div>
          </div>

          {/* Smart weather Adaptation */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50/50 p-5 rounded-[2rem] border border-blue-100 flex flex-col justify-between">
              <span className="material-symbols-outlined text-blue-500 text-2xl mb-2">wb_sunny</span>
              <div>
                <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">UV Insight</p>
                <p className="text-sm font-black text-gray-800">High: Use Sunscreen</p>
              </div>
            </div>
            <div className="bg-orange-50/50 p-5 rounded-[2rem] border border-orange-100 flex flex-col justify-between">
              <span className="material-symbols-outlined text-orange-500 text-2xl mb-2">fastfood</span>
              <div>
                <p className="text-[9px] font-black text-orange-400 uppercase tracking-widest mb-1">Quick Meal</p>
                <p className="text-sm font-black text-gray-800">Ichiran: 5m away</p>
              </div>
            </div>
          </div>
        </section>

        <button onClick={onEndTrip} className="w-full text-center text-gray-300 py-10 font-black text-[10px] uppercase tracking-[0.4em] hover:text-red-400 transition-colors">
          Complete Experience
        </button>
      </main>
    </div>
  );
};

export default DuringTripView;
