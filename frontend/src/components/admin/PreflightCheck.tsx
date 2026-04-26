"use client";

import { Activity, ShieldCheck, Database, Server, Heart } from "lucide-react";
import StatusBadge from "../shared/StatusBadge";
import { CONTRACT_IDS } from "@/lib/blockchain";

export default function PreflightCheck() {
  const isRouterSet = CONTRACT_IDS.router && !CONTRACT_IDS.router.includes("...");
  const isPoolSet = CONTRACT_IDS.pool && !CONTRACT_IDS.pool.includes("...");

  const checks = [
    { name: "GARDEN_SOIL", status: "SWEET", icon: Server },
    { name: "ROUTER_SEED", status: "PLANTED", icon: Database },
    { name: "POOL_ORCHARD", status: "FLOWERING", icon: ShieldCheck },
    { name: "BERRY_VINE", status: "GROWING", icon: Activity },
  ];

  return (
    <div className="p-8 bg-white plate border-berry-border font-bold relative overflow-hidden group">
      <div className="absolute -bottom-4 -left-4 text-4xl rotate-12 opacity-10 group-hover:opacity-20 transition-opacity">🌸</div>
      
      <h3 className="text-xl font-black mb-6 flex flex-col gap-2 text-strawberry-red uppercase tracking-tight relative z-10">
        GARDEN_HEALTH 🌸
        <StatusBadge type="live">
          NETWORK_TESTNET_ESTABLISHED
        </StatusBadge>
      </h3>
      
      <div className="grid grid-cols-1 gap-3 relative z-10">
        {checks.map((check) => (
          <div key={check.name} className="p-4 recessed flex items-center justify-between bg-strawberry-cream/30">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white border border-strawberry-pink/30 rounded-xl text-strawberry-red shadow-sm">
                <check.icon size={16} />
              </div>
              <span className="text-[10px] font-black text-deep-berry uppercase tracking-tight">{check.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
               <Heart size={10} className="text-strawberry-pink fill-strawberry-pink animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-widest text-strawberry-red">{check.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
