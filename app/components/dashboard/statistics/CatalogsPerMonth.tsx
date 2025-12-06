'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Calendar } from 'lucide-react';
import InfoTooltip from './InfoTooltip';

interface CatalogsPerMonthProps {
  data: {
    month: string;
    catalogs: number;
  }[];
}

export default function CatalogsPerMonth({ data }: CatalogsPerMonthProps) {
  // Calculate total catalogs
  const totalCatalogs = data.reduce((acc, item) => acc + item.catalogs, 0);

  return (
    <div className="glassmorphism rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Catalogs per Month</h3>
            <p className="text-sm text-slate-400">Last 6 months</p>
          </div>
          <InfoTooltip text="This bar chart shows the number of catalogs created each month over the last 6 months. It helps you identify trends in your catalog creation activity and plan for future capacity needs." />
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-white">{totalCatalogs}</div>
          <div className="text-xs text-slate-400">Total</div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="colorCatalogs" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#dc2626" stopOpacity={0.8}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis
            dataKey="month"
            stroke="rgba(255,255,255,0.5)"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="rgba(255,255,255,0.5)"
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Legend
            wrapperStyle={{ color: '#fff' }}
          />
          <Bar
            dataKey="catalogs"
            fill="url(#colorCatalogs)"
            radius={[8, 8, 0, 0]}
            name="Catalogs"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
