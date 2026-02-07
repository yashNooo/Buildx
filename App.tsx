
import React, { useState, useEffect, useCallback } from 'react';
import { TripPhase, TripData } from './types';
import { INITIAL_TRIP } from './constants';
import { getAIInsight } from './services/gemini';

// Sub-components
import PreTripView from './components/PreTripView';
import DuringTripView from './components/DuringTripView';
import PostTripView from './components/PostTripView';
import BottomNav from './components/BottomNav';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  const [phase, setPhase] = useState<TripPhase>(TripPhase.PRE_TRIP);
  const [tripData, setTripData] = useState<TripData>(INITIAL_TRIP);
  const [aiInsight, setAiInsight] = useState<string>("Analyzing your itinerary...");
  const [showChat, setShowChat] = useState(false);
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Persistence (LocalStorage as "cookies alternative")
  useEffect(() => {
    const saved = localStorage.getItem('nomad_trip_state_v2');
    if (saved) {
      try {
        const { savedPhase, savedData } = JSON.parse(saved);
        setPhase(savedPhase);
        setTripData(savedData);
      } catch (e) {
        console.error("Failed to parse saved state");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('nomad_trip_state_v2', JSON.stringify({ savedPhase: phase, savedData: tripData }));
  }, [phase, tripData]);

  const updateAIInsight = useCallback(async () => {
    setIsAiThinking(true);
    const insight = await getAIInsight(phase, tripData);
    setAiInsight(insight);
    setIsAiThinking(false);
  }, [phase, tripData]);

  useEffect(() => {
    updateAIInsight();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const renderPhase = () => {
    switch (phase) {
      case TripPhase.PRE_TRIP:
        return <PreTripView data={tripData} insight={aiInsight} isThinking={isAiThinking} onStartTrip={() => setPhase(TripPhase.DURING_TRIP)} />;
      case TripPhase.DURING_TRIP:
        return <DuringTripView data={tripData} insight={aiInsight} isThinking={isAiThinking} onEndTrip={() => setPhase(TripPhase.POST_TRIP)} />;
      case TripPhase.POST_TRIP:
        return <PostTripView data={tripData} insight={aiInsight} onRestart={() => setPhase(TripPhase.PRE_TRIP)} />;
      default:
        return <PreTripView data={tripData} insight={aiInsight} isThinking={isAiThinking} onStartTrip={() => setPhase(TripPhase.DURING_TRIP)} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background relative flex flex-col shadow-2xl overflow-x-hidden selection:bg-primary/20">
      {/* Dynamic Background Decoration */}
      <div className={`fixed inset-0 pointer-events-none transition-colors duration-1000 ${
        phase === TripPhase.PRE_TRIP ? 'bg-blue-50/40' : 
        phase === TripPhase.DURING_TRIP ? 'bg-orange-50/40' : 'bg-emerald-50/40'
      }`} />

      {/* Main Content Area */}
      <main className="flex-1 pb-24 relative z-10 overflow-y-auto no-scrollbar">
        {renderPhase()}
      </main>

      {/* Global Bottom Navigation */}
      <BottomNav phase={phase} setPhase={setPhase} onChatClick={() => setShowChat(true)} />

      {/* Chat Overlay */}
      {showChat && <AIChat onClose={() => setShowChat(false)} tripData={tripData} />}
      
      {/* Dev Tool: Phase Switcher */}
      <div className="fixed top-4 left-4 z-50 pointer-events-none">
        <div className="pointer-events-auto bg-black/60 backdrop-blur-lg rounded-full px-3 py-1 flex items-center gap-3">
          <span className="text-[10px] text-white/50 font-bold tracking-widest uppercase">Simulation</span>
          <button 
            onClick={() => setPhase(p => p === TripPhase.PRE_TRIP ? TripPhase.DURING_TRIP : (p === TripPhase.DURING_TRIP ? TripPhase.POST_TRIP : TripPhase.PRE_TRIP))}
            className="text-white hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-sm">refresh</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
