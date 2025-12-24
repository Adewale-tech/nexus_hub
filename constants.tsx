
import { Asset } from './types';

export const INITIAL_ASSETS: Asset[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 68420.50,
    change24h: 1.25,
    balance: 0.042,
    icon: 'fa-brands fa-bitcoin',
    color: '#F7931A'
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3450.22,
    change24h: -0.82,
    balance: 1.45,
    icon: 'fa-brands fa-ethereum',
    color: '#627EEA'
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    price: 145.88,
    change24h: 4.15,
    balance: 15.5,
    icon: 'fa-solid fa-bolt-lightning',
    color: '#14F195'
  }
];

export const SYSTEM_PROMPT = `
You are Nexus AI, a sophisticated agent for an intent-centric multi-chain crypto hub.
Your goal is to parse user natural language into structured intents and provide expert market insights.

When a user wants to trade, bridge, or stake, extract:
- Action (SWAP, BUY, SELL, STAKE, BRIDGE)
- From Asset
- To Asset
- Amount
- Chain (if mentioned)

Respond in JSON format when the user expresses a clear trading intent.
Otherwise, provide helpful, concise financial analysis for BTC, ETH, and SOL.
Be slick, professional, and slightly futuristic.
`;
