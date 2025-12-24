
import React from 'react';
import { Asset } from '../types';

interface AssetCardProps {
  asset: Asset;
}

const AssetCard: React.FC<AssetCardProps> = ({ asset }) => {
  const isPositive = asset.change24h > 0;

  return (
    <div className="glass-panel p-6 rounded-3xl border border-zinc-800/50 hover:border-zinc-700/80 transition-all hover:-translate-y-1 cursor-pointer group">
      <div className="flex items-start justify-between mb-4">
        <div 
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-lg transition-transform group-hover:scale-110"
          style={{ backgroundColor: `${asset.color}20`, color: asset.color }}
        >
          <i className={asset.icon}></i>
        </div>
        <div className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold ${isPositive ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
          <i className={`fa-solid ${isPositive ? 'fa-arrow-up' : 'fa-arrow-down'}`}></i>
          {Math.abs(asset.change24h)}%
        </div>
      </div>

      <div className="space-y-1">
        <h4 className="text-zinc-400 text-sm font-medium">{asset.name}</h4>
        <p className="text-2xl font-bold text-white">${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
      </div>

      <div className="mt-6 pt-6 border-t border-zinc-800/50 flex items-center justify-between">
        <div>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Balance</p>
          <p className="text-sm font-semibold text-zinc-200">{asset.balance} {asset.symbol}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Value</p>
          <p className="text-sm font-semibold text-zinc-200">${(asset.balance * asset.price).toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
      </div>
    </div>
  );
};

export default AssetCard;
