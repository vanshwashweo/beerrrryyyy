"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  Radio, 
  ExternalLink, 
  ArrowRightLeft, 
  PlusCircle, 
  MinusCircle, 
  Send,
  X 
} from "lucide-react";
import { useState } from "react";
import { useRealtimeEvents } from "@/hooks/useRealtimeEvents";

export default function LiveFeed() {
  const { events, isConnected } = useRealtimeEvents();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);

  const getEventIcon = (type: string) => {
    switch (type) {
      case "swap": return <ArrowRightLeft size={14} className="text-strawberry-red" />;
      case "deposit": return <PlusCircle size={14} className="text-strawberry-red" />;
      case "withdraw": return <MinusCircle size={14} className="text-strawberry-pink" />;
      case "transfer": return <Send size={14} className="text-strawberry-pink" />;
      default: return <Radio size={14} className="text-strawberry-pink" />;
    }
  };

  const getEventLabel = (type: string) => {
    switch (type) {
      case "swap": return "SWEET_SWAP 🍓";
      case "deposit": return "GARDEN_SEED 🌸";
      case "withdraw": return "GARDEN_HARVEST 🧺";
      case "transfer": return "BERRY_GIFT 🎀";
      default: return "GARDEN_EVENT";
    }
  };

  if (isCollapsed) {
    return (
      <button 
        onClick={() => setIsCollapsed(false)}
        className="fixed top-24 right-4 md:right-6 plate p-4 bg-white hover:scale-110 active:scale-95 transition-all z-[100] shadow-berry border-berry-border"
      >
        <Radio size={24} className={isConnected ? "text-strawberry-red animate-pulse" : "text-deep-berry/30"} />
      </button>
    );
  }

  return (
    <div className="fixed top-24 right-4 md:right-6 w-[280px] md:w-[320px] max-h-[calc(100vh-140px)] plate bg-white z-[100] flex flex-col shadow-berry border-berry-border overflow-hidden">
      <div className="p-4 border-b border-strawberry-pink/20 flex items-center justify-between bg-strawberry-cream/30">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-strawberry-red animate-pulse" : "bg-deep-berry/20"}`} />
          <span className="text-[10px] font-black uppercase tracking-widest text-deep-berry/70">BERRY_WATCH 🍓</span>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setIsSoundEnabled(!isSoundEnabled)}
            className={`p-1.5 rounded-xl transition-all ${isSoundEnabled ? "bg-strawberry-cream text-strawberry-red" : "text-deep-berry/30 hover:bg-strawberry-cream"}`}
          >
             <Radio size={14} />
          </button>
          <button onClick={() => setIsCollapsed(true)} className="p-1.5 text-deep-berry/30 hover:bg-strawberry-cream hover:text-strawberry-red transition-all rounded-xl">
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white custom-scrollbar">
        <AnimatePresence mode="popLayout" initial={false}>
          {events.length > 0 ? (
            events.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-4 plate bg-white border-strawberry-pink/10 hover:border-strawberry-pink/40 hover:shadow-md transition-all group relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    {getEventIcon(event.type)}
                    <span className="text-[10px] font-black tracking-tight text-strawberry-red uppercase">
                      {getEventLabel(event.type)}
                    </span>
                  </div>
                  <a 
                    href={`https://blockchain.expert/explorer/testnet/tx/${event.id.split('-')[0]}`} 
                    target="_blank"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ExternalLink size={12} className="text-deep-berry/30 hover:text-strawberry-red" />
                  </a>
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <div className="text-[10px] text-deep-berry/60 font-medium">
                    GARDENER: <span className="text-deep-berry font-black">{event.user.slice(0, 6)}...{event.user.slice(-4)}</span>
                  </div>
                  <div className="text-[11px] font-black truncate text-strawberry-red uppercase tracking-tight">
                    {event.type === 'swap' ? (
                       <span>{Number(event.data.amountIn) / 1e7} WILD → {Number(event.data.amountOut) / 1e7} BERRY</span>
                    ) : event.type === 'deposit' ? (
                       <span>SEED: {Number(event.data.amountA) / 1e7} / {Number(event.data.amountB) / 1e7}</span>
                    ) : (
                       <span>SWEET_ACTIVITY_DETECTED</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="h-40 flex flex-col items-center justify-center text-strawberry-pink gap-3">
               <Radio size={40} className="opacity-30 animate-pulse" />
               <p className="text-[10px] uppercase font-black tracking-[0.2em] opacity-50">HEARING_FLOWERS...</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-3 bg-strawberry-cream/30 border-t border-strawberry-pink/20 text-center">
         <p className="text-[9px] text-deep-berry/50 font-black uppercase tracking-[0.2em]">SUBSCRIBED_TO_GARDEN_VINES</p>
      </div>
    </div>
  );
}
