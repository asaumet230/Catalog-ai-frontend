'use client';

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp } from 'lucide-react';
import InfoTooltip from './InfoTooltip';

interface SuccessRateTrendProps {
  data: {
    date: string;
    successRate: number;
  }[];
}

export default function SuccessRateTrend({ data }: SuccessRateTrendProps) {
  // Calculate average success rate
  const avgSuccessRate = data.reduce((acc, item) => acc + item.successRate, 0) / data.length;

  return (
    <div className="glassmorphism rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Success Rate Trend</h3>
            <p className="text-sm text-slate-400">AI processing accuracy</p>
          </div>
          <InfoTooltip text="This area chart tracks the accuracy of our AI processing over time. The success rate represents the percentage of products successfully processed without errors. Higher percentages indicate better AI performance and data quality." />
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-white">{avgSuccessRate.toFixed(1)}%</div>
          <div className="text-xs text-slate-400">Average</div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="colorSuccessRate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#a855f7" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis
            dataKey="date"
            stroke="rgba(255,255,255,0.5)"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="rgba(255,255,255,0.5)"
            style={{ fontSize: '12px' }}
            domain={[0, 100]}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: '#fff'
            }}
            formatter={(value: number) => [`${value.toFixed(1)}%`, 'Success Rate']}
          />
          <Legend
            wrapperStyle={{ color: '#fff' }}
          />
          <Area
            type="monotone"
            dataKey="successRate"
            stroke="#a855f7"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorSuccessRate)"
            name="Success Rate (%)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
