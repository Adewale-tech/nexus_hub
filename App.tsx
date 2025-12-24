
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import IntentHub from './components/IntentHub';
import Assets from './components/Assets';
import ChatAssistant from './components/ChatAssistant';
import { Asset, Message } from './types';
import { INITIAL_ASSETS } from './constants';

const App: React.FC = () => {
  const [assets, setAssets] = useState<Asset[]>(INITIAL_ASSETS);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Welcome to Nexus. I can help you execute complex multi-chain intents. Try 'Swap 0.5 ETH for SOL' or 'Buy $1000 of BTC'.",
      timestamp: Date.now()
    }
  ]);

  // Simulate price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets(prev => prev.map(a => ({
        ...a,
        price: a.price * (1 + (Math.random() * 0.002 - 0.001))
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Router>
      <div className="flex h-screen w-full bg-[#09090b] text-zinc-100 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 flex flex-col relative overflow-hidden">
          <Header />
          
          <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-10 custom-scrollbar">
            <Routes>
              <Route path="/" element={<Dashboard assets={assets} />} />
              <Route path="/intent" element={<IntentHub assets={assets} />} />
              <Route path="/assets" element={<Assets assets={assets} />} />
            </Routes>
          </div>

          <ChatAssistant 
            isOpen={isChatOpen} 
            setIsOpen={setIsChatOpen} 
            messages={messages} 
            setMessages={setMessages}
          />
        </main>
      </div>
    </Router>
  );
};

export default App;
