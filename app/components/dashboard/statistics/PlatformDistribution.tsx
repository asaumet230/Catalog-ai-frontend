'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { ShoppingCart } from 'lucide-react';
import InfoTooltip from './InfoTooltip';

interface PlatformDistributionProps {
  data: {
    platform: string;
    count: number;
    percentage: number;
  }[];
}

const COLORS = {
  shopify: '#95bf47',
  woocommerce: '#96588a',
  bigcommerce: '#1e3a8a',
  magento: '#f26322',
};

const PLATFORM_NAMES: Record<string, string> = {
  shopify: 'Shopify',
  woocommerce: 'WooCommerce',
  bigcommerce: 'BigCommerce',
  magento: 'Magento',
};

export default function PlatformDistribution({ data }: PlatformDistributionProps) {
  const chartData = data.map((item) => ({
    name: PLATFORM_NAMES[item.platform] || item.platform,
    value: item.count,
    percentage: item.percentage,
  }));

  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percentage }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        className="text-sm font-bold"
        style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
      >
        {`${percentage.toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="glassmorphism rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Platform Distribution</h3>
            <p className="text-sm text-slate-400">Catalogs by platform</p>
          </div>
        </div>
        <InfoTooltip text="This donut chart displays how your catalogs are distributed across different e-commerce platforms. It helps you understand which platforms you're using most frequently and identify opportunities for expansion." />
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomLabel}
            outerRadius={100}
            innerRadius={60}
            fill="#8884d8"
            dataKey="value"
            paddingAngle={2}
          >
            {chartData.map((entry, index) => {
              const platformKey = data[index].platform as keyof typeof COLORS;
              return <Cell key={`cell-${index}`} fill={COLORS[platformKey] || '#94a3b8'} />;
            })}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: '#fff'
            }}
            itemStyle={{
              color: '#fff'
            }}
            formatter={(value: number, name: string, props: any) => [
              `${props.payload.percentage.toFixed(0)}%`,
              name
            ]}
          />
          <Legend
            wrapperStyle={{ color: '#fff' }}
            iconType="circle"
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        {data.map((item) => (
          <div key={item.platform} className="bg-white/5 rounded-lg p-3 border border-white/10 hover:bg-white/10 transition-colors">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: COLORS[item.platform as keyof typeof COLORS] || '#94a3b8'
                  }}
                />
                <span className="text-xs text-slate-400">
                  {PLATFORM_NAMES[item.platform] || item.platform}
                </span>
              </div>
              <span className="text-xs font-semibold text-emerald-400">{item.percentage}%</span>
            </div>
            <div className="text-2xl font-bold text-white">{item.count}</div>
            <div className="text-xs text-slate-500 mt-1">catalogs</div>
          </div>
        ))}
      </div>
    </div>
  );
}
