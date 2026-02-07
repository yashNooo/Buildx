
import React from 'react';
import { TripPhase } from '../types';

interface Props {
  phase: TripPhase;
  setPhase: (p: TripPhase) => void;
  onChatClick: () => void;
}

const BottomNav: React.FC<Props> = ({ phase, onChatClick }) => {
  const getColor = () => {
    if (phase === TripPhase.PRE_TRIP) return 'text-primary';
    if (phase === TripPhase.DURING_TRIP) return 'text-secondary';
    return 'text-success';
  };

  const getBg = () => {
    if (phase === TripPhase.PRE_TRIP) return 'bg-primary shadow-primary/40';
    if (phase === TripPhase.DURING_TRIP) return 'bg-secondary shadow-orange-400/40';
    return 'bg-success shadow-success/40';
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass-panel ios-blur border-t border-gray-100 px-8 py-3 pb-8 flex justify-between items-center z-40">
      <button className={`flex flex-col items-center gap-1 ${getColor()}`}>
        <span className="material-symbols-outlined !fill-1">home</span>
        <span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-gray-300">
        <span className="material-symbols-outlined">explore</span>
        <span className="text-[10px] font-bold uppercase tracking-tighter">Explore</span>
      </button>
      
      {/* Central AI FAB */}
      <button 
        onClick={onChatClick}
        className={`w-14 h-14 -mt-10 rounded-full ${getBg()} flex items-center justify-center text-white shadow-2xl border-4 border-white active:scale-90 transition-transform`}
      >
        <span className="material-symbols-outlined text-[28px]">chat_bubble</span>
      </button>

      <button className="flex flex-col items-center gap-1 text-gray-300">
        <span className="material-symbols-outlined">map</span>
        <span className="text-[10px] font-bold uppercase tracking-tighter">Itinerary</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-gray-300">
        <span className="material-symbols-outlined">person</span>
        <span className="text-[10px] font-bold uppercase tracking-tighter">Profile</span>
      </button>
    </nav>
  );
};

export default BottomNav;
