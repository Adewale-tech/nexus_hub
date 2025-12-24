
import React from 'react';
import { Asset } from '../types';

interface AssetsProps {
  assets: Asset[];
}

const Assets: React.FC<AssetsProps> = ({ assets }) => {
  return (
    <div className="animate-in fade-in duration-700">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2 text-white">Your Assets</h1>
        <p className="text-zinc-500">Deep dive into your portfolio holdings and allocations.</p>
      </div>

      <div className="glass-panel rounded-3xl overflow-hidden border border-zinc-800/50">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="px-8 py-5 text-xs font-bold text-zinc-500 uppercase tracking-widest">Asset</th>
              <th className="px-8 py-5 text-xs font-bold text-zinc-500 uppercase tracking-widest">Price</th>
              <th className="px-8 py-5 text-xs font-bold text-zinc-500 uppercase tracking-widest">Balance</th>
              <th className="px-8 py-5 text-xs font-bold text-zinc-500 uppercase tracking-widest">24h Change</th>
              <th className="px-8 py-5 text-xs font-bold text-zinc-500 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {assets.map((asset) => (
              <tr key={asset.id} className="hover:bg-zinc-800/20 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-sm"
                      style={{ backgroundColor: `${asset.color}20`, color: asset.color }}
                    >
                      <i className={asset.icon}></i>
                    </div>
                    <div>
                      <p className="font-bold text-white">{asset.name}</p>
                      <p className="text-xs text-zinc-500 uppercase">{asset.symbol}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <p className="font-medium text-white">${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                </td>
                <td className="px-8 py-6">
                  <p className="font-medium text-white">{asset.balance} {asset.symbol}</p>
                  <p className="text-xs text-zinc-500">${(asset.balance * asset.price).toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                </td>
                <td className="px-8 py-6">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${asset.change24h > 0 ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10'}`}>
                    {asset.change24h > 0 ? '+' : ''}{asset.change24h}%
                  </span>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white transition-all opacity-0 group-hover:opacity-100">
                      <i className="fa-solid fa-arrow-right-arrow-left"></i>
                    </button>
                    <button className="p-2 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white transition-all opacity-0 group-hover:opacity-100">
                      <i className="fa-solid fa-chart-line"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Assets;
