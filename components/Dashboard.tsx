
import React from 'react';
import { Asset } from '../types';
import AssetCard from './AssetCard';
import MarketChart from './MarketChart';

interface DashboardProps {
  assets: Asset[];
}

const Dashboard: React.FC<DashboardProps> = ({ assets }) => {
  const totalBalance = assets.reduce((acc, curr) => acc + (curr.balance * curr.price), 0);

  return (
    <div className="animate-in fade-in duration-700 slide-in-from-bottom-4">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-white">Market Overview</h1>
          <p className="text-zinc-500">Track your portfolio performance across multiple chains.</p>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="text-right">
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Net Worth</p>
            <p className="text-2xl font-bold text-white">${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">24h Profit</p>
            <p className="text-2xl font-bold text-green-400">+$1,240.45</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {assets.map((asset) => (
          <AssetCard key={asset.id} asset={asset} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 glass-panel rounded-3xl p-8 border border-zinc-800/50">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-semibold text-white">Market Trends</h3>
            <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800">
              <button className="px-4 py-1.5 text-xs font-medium rounded-lg bg-zinc-800 text-white">1D</button>
              <button className="px-4 py-1.5 text-xs font-medium rounded-lg text-zinc-500 hover:text-zinc-300">1W</button>
              <button className="px-4 py-1.5 text-xs font-medium rounded-lg text-zinc-500 hover:text-zinc-300">1M</button>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <MarketChart assets={assets} />
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-8 border border-zinc-800/50">
          <h3 className="text-lg font-semibold text-white mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-arrow-down-long"></i>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-zinc-200">Received ETH</p>
                  <p className="text-xs text-zinc-500">2 hours ago • From 0x34...2a</p>
                </div>
                <p className="text-sm font-semibold text-white">+0.50 ETH</p>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-400 text-sm font-medium hover:text-white hover:border-zinc-700 transition-all">
            View All History
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
