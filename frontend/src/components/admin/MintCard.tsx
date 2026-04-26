"use client";

import { useState, useEffect } from "react";
import { Coins, Loader2, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import StatusBadge from "../shared/StatusBadge";
import { useAdmin } from "@/hooks/useAdmin";
import { useBlockchain } from "@/hooks/useBlockchain";
import { toast } from "sonner";
import confetti from "canvas-confetti";
import { ISSUER_ADDRESS } from "@/lib/blockchain";

function RecipientStatus({ address }: { address: string }) {
  const [status, setStatus] = useState<"checking" | "valid" | "invalid">("checking");
  const { checkAssetTrust } = useBlockchain();

  useEffect(() => {
    const verify = async () => {
      setStatus("checking");
      try {
        const hasTrust = await checkAssetTrust("BERRY", address);
        setStatus(hasTrust ? "valid" : "invalid");
      } catch {
        setStatus("invalid");
      }
    };
    if (address.length === 56) verify();
  }, [address, checkAssetTrust]);

  if (status === "checking") return <Loader2 className="animate-spin text-strawberry-pink" size={16} />;
  return status === "valid" ? (
    <StatusBadge type="success">VALID_GARDEN_TRUST</StatusBadge>
  ) : (
    <StatusBadge type="error">MISSING_TRUSTLINE</StatusBadge>
  );
}

export default function MintCard() {
  const { mintToken } = useAdmin();
  const { address, checkAssetTrust } = useBlockchain();
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  
  const MM_ADDRESS = "GC7SEQUPZUQSFX4HZECHCF5CSD7VYUVXCDREQBHQVS5BLDCOESCD33HL";
  const isIssuer = address && address === ISSUER_ADDRESS;
  const isNotIssuer = address && !isIssuer;

  // Smart defaulting: If issuer is connected, point to Market Maker
  useEffect(() => {
    if (isIssuer && !recipient) {
      setRecipient(MM_ADDRESS);
    } else if (!address) {
      setRecipient("");
    }
  }, [address, isIssuer, recipient]);

  const handleMint = async () => {
    if (!recipient || !amount) {
      toast.error("Please fill in recipient and amount");
      return;
    }

    setLoading(true);
    try {
      // Step 1: Trustline & Account Check
      try {
        const hasTrust = await checkAssetTrust("BERRY", recipient);
        if (!hasTrust) {
          toast.error("Recipient lacks trustline", {
            description: "They must enable BERRY trustline first."
          });
          setLoading(false);
          return;
        }
      } catch (e: any) {
        if (e.response?.status === 404) {
          toast.error("Account not funded", {
            description: "The recipient wallet needs XLM to perform transactions on Testnet.",
            action: {
              label: "Get XLM",
              onClick: () => window.open(`https://laboratory.stellar.org/#account-creator?public_key=${recipient}`, "_blank")
            }
          });
          setLoading(false);
          return;
        }
      }

      await mintToken(recipient, amount);
      
      // Record to MongoDB
      await fetch("/api/admin/logs", {
        method: "POST",
        body: JSON.stringify({
          adminAddress: address,
          action: "MINT",
          details: `Minted ${amount} BERRY to ${recipient}`,
          txHash: "tx_mint_" + Math.random().toString(36).substring(7)
        })
      });

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      setAmount("");
    } catch (e) {
      // Errors are handled by the useAdmin hook toasts
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 plate border-berry-border relative overflow-hidden group font-bold">
      <div className="absolute -top-4 -right-4 text-4xl rotate-12 opacity-10 group-hover:opacity-20 transition-opacity">🍓</div>
      
      <div className="flex justify-between items-center mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-strawberry-cream rounded-2xl">
            <Coins className="text-strawberry-red" size={20} />
          </div>
          <div>
            <h3 className="text-xl font-black text-strawberry-red uppercase tracking-tight">BERRY_MINT 🍓</h3>
            <p className="text-[10px] text-deep-berry/70 font-black uppercase tracking-tight">GARDEN_ASSET_ISSUANCE_MODULE</p>
          </div>
        </div>
        <StatusBadge type="live">FLOWERS_READY</StatusBadge>
      </div>

      <div className="space-y-4 relative z-10">
        <div>
          <label className="text-[10px] font-black uppercase tracking-widest text-deep-berry/60 mb-2 block">GARDENER_ID</label>
          <div className="w-full recessed px-6 py-4 text-[10px] text-deep-berry bg-strawberry-cream/30 overflow-hidden text-ellipsis rounded-2xl">
            {address || "NOT_ESTABLISHED"}
          </div>
        </div>

        <div className="relative group/input">
           <label className="text-[10px] font-black uppercase tracking-widest text-deep-berry/60 mb-2 block">RECIPIENT_BASKET</label>
           <input 
            type="text"
            placeholder="G..."
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="w-full recessed px-6 py-4 outline-none text-[10px] text-deep-berry bg-white rounded-2xl pr-32 focus:border-strawberry-pink transition-colors"
          />
          {recipient && recipient.length === 56 && (
            <div className="absolute right-4 bottom-3">
               <RecipientStatus address={recipient} />
            </div>
          )}
        </div>

        <div>
          <label className="text-[10px] font-black uppercase tracking-widest text-deep-berry/60 mb-2 block">SWEET_QUANTITY</label>
          <div className="relative">
            <input 
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full recessed px-6 py-4 outline-none font-black text-2xl text-strawberry-red bg-white rounded-2xl focus:border-strawberry-pink transition-colors"
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-xs font-black text-strawberry-pink">BERRY</div>
          </div>
        </div>

        {isNotIssuer && (
          <div className="recessed p-4 flex items-start gap-3 bg-strawberry-cream/50 border-strawberry-pink/30">
            <AlertCircle className="text-strawberry-red shrink-0 mt-0.5" size={16} />
            <div className="text-[9px] text-deep-berry leading-tight font-black uppercase">
              <strong>IDENTITY_MISMATCH:</strong> ONLY_PRIMARY_ISSUER_HAS_MINT_AUTHORITY.
            </div>
          </div>
        )}

        <button
          onClick={handleMint}
          disabled={!!(loading || isNotIssuer)}
          className="btn-berry w-full py-4 bg-strawberry-red text-white font-black flex items-center justify-center gap-2 uppercase tracking-widest rounded-2xl shadow-berry active:scale-95 transition-all"
        >
          {loading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <>
              <Sparkles size={20} /> MINT_SWEET_BERRIES ✨
            </>
          )}
        </button>
      </div>
    </div>
  );
}
