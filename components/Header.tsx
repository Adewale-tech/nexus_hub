
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="h-20 border-b border-zinc-800 flex items-center justify-between px-8 bg-[#09090b]/80 backdrop-blur-md sticky top-0 z-40">
      <div className="flex-1 max-w-xl relative group">
        <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-indigo-400 transition-colors"></i>
        <input 
          type="text" 
          placeholder="Search markets, assets, or commands..." 
          className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all placeholder:text-zinc-600"
        />
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2.5 bg-zinc-900/50 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-colors">
          <i className="fa-regular fa-bell"></i>
        </button>
        
        <div className="h-10 w-px bg-zinc-800 mx-2"></div>

        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-indigo-600/20 active:scale-95">
          <i className="fa-solid fa-wallet"></i>
          <span className="hidden sm:inline">Connect Wallet</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
