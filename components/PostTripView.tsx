
import React from 'react';
import { TripData } from '../types';

interface Props {
  data: TripData;
  insight: string;
  onRestart: () => void;
}

const PostTripView: React.FC<Props> = ({ data, insight, onRestart }) => {
  return (
    <div className="p-6 space-y-10 animate-in fade-in slide-in-from-left-6 duration-700">
      <header className="flex flex-col items-center text-center py-4">
         <div className="w-16 h-16 bg-emerald-500 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-emerald-200 mb-4">
           <span className="material-symbols-outlined text-3xl">done_all</span>
         </div>
         <h1 className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic">Back From {data.destination}</h1>
         <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mt-2">Nomad Reflection Phase</p>
      </header>

      {/* Stylized Memories Stack */}
      <div className="relative h-[340px] w-full flex items-center justify-center py-4 group">
        <div className="absolute transform -rotate-12 -translate-x-12 w-64 h-80 bg-white p-4 rounded-xl shadow-lg border border-gray-100 transition-transform group-hover:rotate-0 duration-500">
          <img src="https://images.unsplash.com/photo-15420518418c7-57300410662e?auto=format&fit=crop&w=400&h=500&q=80" className="w-full h-56 object-cover rounded-lg" alt="Memory" />
          <p className="mt-6 text-[10px] text-center text-gray-400 font-black uppercase tracking-widest italic">Kyoto Bamboo Groves</p>
        </div>
        <div className="absolute transform rotate-6 translate-x-10 translate-y-6 w-64 h-80 bg-white p-4 rounded-xl shadow-2xl border border-gray-100 z-10 transition-transform group-hover:scale-110 duration-500">
          <img src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=400&h=500&q=80" className="w-full h-56 object-cover rounded-lg" alt="Memory" />
          <p className="mt-6 text-[12px] text-center text-gray-800 font-black italic uppercase tracking-tight">The {data.destination} Odyssey</p>
        </div>
      </div>

      {/* AI Post-Trip Analytics */}
      <section className="bg-gray-900 text-white rounded-[2.5rem] p-8 space-y-6 shadow-2xl">
         <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-2xl">auto_awesome</span>
            <h3 className="text-lg font-black italic uppercase tracking-tighter">AI Trip Reflection</h3>
         </div>
         <p className="text-sm font-bold text-gray-300 leading-relaxed italic">
           "{insight}"
         </p>
         <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
               <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Efficiency</p>
               <p className="text-xl font-black text-primary">94% <span className="text-[10px] text-success ml-1">+2%</span></p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
               <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Spent</p>
               <p className="text-xl font-black text-secondary">${data.spent}</p>
            </div>
         </div>
      </section>

      {/* Action List */}
      <div className="space-y-4">
         <button className="w-full bg-white border border-gray-100 py-5 rounded-[2rem] shadow-sm flex items-center justify-between px-8 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
                  <span className="material-symbols-outlined">payments</span>
               </div>
               <div className="text-left">
                  <p className="text-sm font-black uppercase tracking-tight">Pending Splits</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">4 Friends pending</p>
               </div>
            </div>
            <span className="material-symbols-outlined text-gray-300">chevron_right</span>
         </button>
         
         <button className="w-full bg-white border border-gray-100 py-5 rounded-[2rem] shadow-sm flex items-center justify-between px-8 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <span className="material-symbols-outlined">auto_stories</span>
               </div>
               <div className="text-left">
                  <p className="text-sm font-black uppercase tracking-tight">Generate Logbook</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">PDF Summary Ready</p>
               </div>
            </div>
            <span className="material-symbols-outlined text-gray-300">download</span>
         </button>
      </div>

      <div className="pt-4 pb-12">
        <button 
          onClick={onRestart} 
          className="w-full py-5 bg-gray-100 text-gray-400 rounded-[2rem] font-black text-[11px] tracking-[0.3em] uppercase hover:bg-gray-200 hover:text-gray-600 transition-all active:scale-95"
        >
          Reset Simulation
        </button>
      </div>
    </div>
  );
};

export default PostTripView;
