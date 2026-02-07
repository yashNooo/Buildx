
import React, { useState, useEffect, useRef } from 'react';
import { createChatSession } from '../services/gemini';
import { TripData } from '../types';

interface Props {
  onClose: () => void;
  tripData: TripData;
}

const AIChat: React.FC<Props> = ({ onClose, tripData }) => {
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string; links?: any[] }[]>([
    { role: 'ai', text: `Hi Alex! I'm ready to help with your trip to ${tripData.destination}. Need recommendations or budget checks?` }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatRef.current = createChatSession(tripData);
  }, [tripData]);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput("");
    setIsLoading(true);

    try {
      const result = await chatRef.current.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: result.text || "I'm processing that information." 
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: "Sorry, I lost connection to the travel database. Try again?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex flex-col items-center justify-end">
      <div className="w-full max-w-md bg-white rounded-t-[2.5rem] h-[85vh] flex flex-col shadow-2xl animate-in slide-in-from-bottom duration-300">
        <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-4 mb-2 cursor-pointer" onClick={onClose}></div>
        
        <header className="px-8 py-4 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined">smart_toy</span>
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Nomad AI Assistant</h3>
              <p className="text-[10px] text-primary font-bold uppercase tracking-widest">Active Context: {tripData.destination}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar scroll-smooth">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-5 py-3.5 rounded-2xl text-[14px] leading-relaxed shadow-sm ${
                m.role === 'user' 
                ? 'bg-primary text-white rounded-tr-none' 
                : 'bg-gray-100 text-gray-700 rounded-tl-none border border-gray-200/50'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 px-5 py-3 rounded-2xl rounded-tl-none animate-pulse flex gap-1">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 pb-12 bg-white border-t border-gray-100">
          <div className="relative flex items-center">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about trains, weather, or hotels..."
              className="w-full pl-5 pr-14 py-4 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-primary/20 text-[14px]"
            />
            <button 
              disabled={isLoading}
              onClick={handleSend}
              className="absolute right-2 w-11 h-11 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg active:scale-95 transition-all disabled:opacity-50"
            >
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
