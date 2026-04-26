"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Heart } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-strawberry-cream">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-background opacity-20 pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-6 py-2 recessed bg-white/50 text-[10px] font-black mb-8 text-strawberry-red rounded-full border border-strawberry-pink/20 shadow-sm">
            <span className="flex h-2 w-2 bg-strawberry-red rounded-full animate-pulse" />
                STATUS: FLOWERS_ARE_BLOOMING 🌸
          </div>
          <h1 className="text-6xl md:text-8xl font-black leading-[0.85] mb-8 text-strawberry-red font-accent tracking-tight">
            Berry <br />
            <span className="text-strawberry-pink">Swap 🍓</span>
          </h1>
          <p className="text-xl font-bold text-deep-berry mb-10 max-w-lg leading-relaxed uppercase tracking-tight">
            The sweetest decentralized exchange. Pick fresh tokens. Seed your garden. Experience the dreamy side of DeFi. 🎀
          </p>
          <div className="flex flex-wrap gap-6">
            <Link href="/swap" className="btn-berry bg-strawberry-red text-white px-10 py-5 text-lg flex items-center gap-2 rounded-2xl shadow-berry hover:scale-105 transition-all">
              START_SWAPPING 🍓 <ArrowRight size={20} />
            </Link>
            <Link href="#features" className="btn-berry px-10 py-5 text-lg text-strawberry-red bg-white border-berry-border hover:bg-strawberry-cream transition-all rounded-2xl shadow-berry">
              LEARN_GARDENING 🧺
            </Link>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 plate bg-white border-2 border-strawberry-pink/30 flex items-center justify-center text-lg shadow-sm">
                  {i % 2 === 0 ? "🍓" : "🌸"}
                </div>
              ))}
            </div>
            <div className="text-[10px] font-black text-deep-berry uppercase tracking-widest">
              <span className="text-strawberry-red font-black">5,000+</span>
              <span className="ml-2">HAPPY_GARDENERS 🎀</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Main Hero Asset */}
          <div className="relative w-full max-w-md plate p-4 bg-white/80 border-4 border-strawberry-pink shadow-berry-hover">
             <div className="recessed p-2 bg-strawberry-cream/30 rounded-3xl overflow-hidden aspect-square flex items-center justify-center text-8xl">
                🍓
             </div>
             
             {/* Sweetness Meter */}
             <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="absolute -top-8 -right-8 plate p-6 bg-white shadow-2xl border-2 border-strawberry-pink"
             >
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-strawberry-cream rounded-2xl text-strawberry-red">
                       <Heart size={24} className="fill-strawberry-red" />
                    </div>
                    <div>
                       <div className="text-[10px] uppercase font-black text-strawberry-pink tracking-widest">GARDEN_SWEETNESS</div>
                       <div className="text-2xl font-black text-strawberry-red">99.9% 🍬</div>
                    </div>
                 </div>
             </motion.div>

             {/* Floating Decor */}
             <div className="absolute -bottom-6 -left-6 plate p-3 bg-white text-2xl shadow-lg border border-strawberry-pink/30">
                🎀
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
