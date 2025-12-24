
import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Asset } from '../types';

interface MarketChartProps {
  assets: Asset[];
}

const generateMockData = (basePrice: number) => {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    price: basePrice * (1 + (Math.random() * 0.05 - 0.025))
  }));
};

const MarketChart: React.FC<MarketChartProps> = ({ assets }) => {
  const selectedAsset = assets[0]; // Default to BTC
  const data = generateMockData(selectedAsset.price);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={selectedAsset.color} stopOpacity={0.3}/>
            <stop offset="95%" stopColor={selectedAsset.color} stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#27272a" strokeDasharray="3 3" />
        <XAxis 
          dataKey="time" 
          stroke="#52525b" 
          fontSize={10} 
          tickLine={false} 
          axisLine={false}
          interval={4}
        />
        <YAxis 
          hide 
          domain={['dataMin', 'dataMax']}
        />
        <Tooltip 
          contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px' }}
          itemStyle={{ color: '#fff', fontSize: '12px' }}
          labelStyle={{ color: '#71717a', fontSize: '10px' }}
        />
        <Area 
          type="monotone" 
          dataKey="price" 
          stroke={selectedAsset.color} 
          strokeWidth={3}
          fillOpacity={1} 
          fill="url(#colorPrice)" 
          animationDuration={2000}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default MarketChart;
