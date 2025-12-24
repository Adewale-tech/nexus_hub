
import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const links = [
    { to: '/', icon: 'fa-th-large', label: 'Dashboard' },
    { to: '/intent', icon: 'fa-bolt', label: 'Intent Hub' },
    { to: '/assets', icon: 'fa-wallet', label: 'Assets' },
  ];

  return (
    <aside className="w-20 lg:w-64 border-r border-zinc-800 flex flex-col items-center lg:items-start py-8 bg-[#09090b] transition-all">
      <div className="px-6 mb-12 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <i className="fa-solid fa-n text-white text-xl"></i>
        </div>
        <span className="hidden lg:block font-bold text-2xl tracking-tight text-white">NEXUS</span>
      </div>

      <nav className="w-full space-y-2 px-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `
              flex items-center gap-4 px-4 py-3 rounded-xl transition-all group
              ${isActive 
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 shadow-[0_0_15px_-3px_rgba(99,102,241,0.2)]' 
                : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800/50'}
            `}
          >
            <i className={`fa-solid ${link.icon} text-lg lg:w-6 flex justify-center`}></i>
            <span className="hidden lg:block font-medium">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto px-3 w-full">
        <div className="lg:bg-zinc-900/50 rounded-2xl p-4 border border-zinc-800/50 hidden lg:block">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-zinc-500 font-medium">GAS TRACKER</span>
            <span className="text-xs text-green-400 font-mono">12 Gwei</span>
          </div>
          <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 w-1/4"></div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
