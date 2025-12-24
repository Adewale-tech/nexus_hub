
export type Asset = {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  balance: number;
  icon: string;
  color: string;
};

export type IntentAction = 'SWAP' | 'BUY' | 'SELL' | 'STAKE' | 'BRIDGE' | 'UNKNOWN';

export interface UserIntent {
  action: IntentAction;
  fromAsset?: string;
  toAsset?: string;
  amount?: number;
  targetPrice?: number;
  chain?: string;
  originalText: string;
}

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  intent?: UserIntent;
};

export interface MarketStats {
  asset: string;
  data: { timestamp: string; price: number }[];
}
