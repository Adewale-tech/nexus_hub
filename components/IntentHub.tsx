
import React, { useState } from 'react';
import { Asset, UserIntent } from '../types';
import { resolveIntent } from '../services/geminiService';

interface IntentHubProps {
  assets: Asset[];
}

const IntentHub: React.FC<IntentHubProps> = ({ assets }) => {
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resolvedIntent, setResolvedIntent] = useState<UserIntent | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setIsLoading(true);
    const result = await resolveIntent(inputValue);
    setResolvedIntent(result);
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 animate-in fade-in zoom-in-95 duration-500">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black text-white mb-4 tracking-tight">What do you want to achieve?</h2>
        <p className="text-zinc-500 text-lg">Nexus parses your natural language into multi-chain transactions.</p>
      </div>

      <div className="gradient-border p-[1px] rounded-[2rem] overflow-hidden shadow-[0_0_50px_-12px_rgba(99,102,241,0.3)]">
        <div className="bg-[#09090b] p-8 md:p-12 rounded-[calc(2rem-1px)]">
          <form onSubmit={handleSubmit} className="relative">
            <input 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="e.g. 'Swap 0.5 ETH for SOL' or 'Stake my idle BTC'"
              className="w-full bg-zinc-900/50 border-2 border-zinc-800 rounded-3xl py-6 px-8 text-xl focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all text-white placeholder:text-zinc-600"
            />
            <button 
              type="submit"
              disabled={isLoading || !inputValue}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-3 transition-all active:scale-95 shadow-xl shadow-indigo-600/20"
            >
              {isLoading ? (
                <>
                  <i className="fa-solid fa-circle-notch fa-spin"></i>
                  Resolving...
                </>
              ) : (
                <>
                  Resolve
                  <i className="fa-solid fa-arrow-right"></i>
                </>
              )}
            </button>
          </form>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <button onClick={() => setInputValue("Swap 1 ETH for BTC")} className="px-4 py-2 rounded-xl bg-zinc-900 text-zinc-400 text-sm hover:text-white hover:bg-zinc-800 border border-zinc-800 transition-all">"Swap 1 ETH for BTC"</button>
            <button onClick={() => setInputValue("Stake 10 SOL on Solana")} className="px-4 py-2 rounded-xl bg-zinc-900 text-zinc-400 text-sm hover:text-white hover:bg-zinc-800 border border-zinc-800 transition-all">"Stake 10 SOL"</button>
            <button onClick={() => setInputValue("Bridge BTC from Bitcoin to Ethereum")} className="px-4 py-2 rounded-xl bg-zinc-900 text-zinc-400 text-sm hover:text-white hover:bg-zinc-800 border border-zinc-800 transition-all">"Bridge BTC to ETH"</button>
          </div>
        </div>
      </div>

      {resolvedIntent && !isLoading && (
        <div className="mt-12 animate-in slide-in-from-top-4 fade-in duration-500">
          <div className="glass-panel p-8 rounded-3xl border-2 border-indigo-500/20 bg-indigo-500/5">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white">
                <i className="fa-solid fa-wand-magic-sparkles text-xl"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Intent Confirmed</h3>
                <p className="text-sm text-zinc-500">Optimizing routes across 12 chains...</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Action</p>
                  <p className="text-lg font-bold text-white">{resolvedIntent.action}</p>
                </div>
                <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Amount</p>
                  <p className="text-lg font-bold text-white">{resolvedIntent.amount || 'Market'} {resolvedIntent.fromAsset || ''}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Target Asset</p>
                  <p className="text-lg font-bold text-white">{resolvedIntent.toAsset || 'N/A'}</p>
                </div>
                <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Projected Fees</p>
                  <p className="text-lg font-bold text-green-400">~$4.20 (Gas Saved: $12)</p>
                </div>
              </div>
            </div>

            <button className="w-full py-5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-lg font-bold transition-all shadow-xl shadow-indigo-600/40 active:scale-[0.98]">
              Execute Intent
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IntentHub;
