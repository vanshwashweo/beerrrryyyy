"use client";

import { motion } from "framer-motion";
import { Activity, Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useBlockchain } from "@/hooks/useBlockchain";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { address, connect, loading } = useBlockchain();

  return (
    <nav className="fixed top-0 w-full z-[999] px-6 py-4">
      <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-md plate px-8 py-3 flex items-center justify-between border-berry-border shadow-berry">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 recessed bg-strawberry-cream group-hover:scale-110 transition-all rounded-xl">
            <Activity size={20} className="text-strawberry-red" />
          </div>
          <span className="font-bold text-2xl tracking-tighter text-strawberry-red font-accent">BerrySwap 🍓</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-xs font-black text-deep-berry/70">
          <Link href="/swap" className="hover:text-strawberry-red transition-colors uppercase tracking-widest">BERRY_SWAP</Link>
          <Link href="/liquidity" className="hover:text-strawberry-red transition-colors uppercase tracking-widest">THE_GARDEN</Link>
          <Link href="/pool" className="hover:text-strawberry-red transition-colors uppercase tracking-widest">ORCHARD_STATS</Link>
          <Link href="/admin" className="hover:text-strawberry-red transition-colors border-l border-strawberry-pink/30 pl-8 uppercase tracking-widest text-strawberry-red font-black">GARDEN_HUB 🎀</Link>
          
          <button 
            onClick={connect}
            disabled={loading}
            className="btn-berry py-2 rounded-xl text-[10px] tracking-widest font-black shadow-berry active:scale-95 transition-all"
          >
            {loading ? "BREWING..." : address ? `${address.slice(0,4)}...${address.slice(-4)}` : "CONNECT_BASKET ✨"}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-strawberry-red p-2 plate border-strawberry-pink/30" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-24 left-6 right-6 plate bg-white p-8 flex flex-col gap-6 text-center font-bold shadow-2xl border-berry-border"
        >
          <Link href="/swap" onClick={() => setIsOpen(false)} className="text-deep-berry hover:text-strawberry-red text-sm tracking-widest uppercase">BERRY_SWAP 🍓</Link>
          <Link href="/liquidity" onClick={() => setIsOpen(false)} className="text-deep-berry hover:text-strawberry-red text-sm tracking-widest uppercase">THE_GARDEN 🌸</Link>
          <Link href="/pool" onClick={() => setIsOpen(false)} className="text-deep-berry hover:text-strawberry-red text-sm tracking-widest uppercase">ORCHARD_STATS 🧺</Link>
          <Link href="/admin" onClick={() => setIsOpen(false)} className="text-strawberry-red font-black text-sm tracking-widest uppercase">GARDEN_HUB 🎀</Link>
          <button 
             onClick={() => { connect(); setIsOpen(false); }}
             disabled={loading}
             className="btn-berry w-full rounded-xl py-4 shadow-berry"
          >
             {loading ? "BREWING..." : address ? `${address.slice(0,4)}...${address.slice(-4)}` : "CONNECT_BASKET ✨"}
          </button>
        </motion.div>
      )}
    </nav>
  );
}
