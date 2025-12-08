'use client';

import { useState } from 'react';
import type { PlatformSpec, ColumnSpec } from '@/app/interfaces';
import { DownloadButton } from './DownloadButton';
import { CheckCircle, Sparkles } from 'lucide-react';

interface PlatformTabsProps {
  platforms: PlatformSpec[];
  wooCommerceColumns: ColumnSpec[];
  shopifyColumns: ColumnSpec[];
}

export function PlatformTabs({ platforms, wooCommerceColumns, shopifyColumns }: PlatformTabsProps) {
  const [activeTab, setActiveTab] = useState<'woocommerce' | 'shopify'>('woocommerce');

  const activePlatform = platforms.find(p => p.id === activeTab);
  const activeColumns = activeTab === 'woocommerce' ? wooCommerceColumns : shopifyColumns;
  const requiredColumns = activeColumns.filter(col => col.required);
  const aiGeneratedColumns = activeColumns.filter(col => col.aiGenerated);

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {platforms.map((platform) => (
          <button
            key={platform.id}
            onClick={() => setActiveTab(platform.id)}
            className={`
              flex-1 px-6 py-3 rounded-xl font-semibold transition-all duration-200
              ${activeTab === platform.id
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
              }
            `}
          >
            {platform.name}
          </button>
        ))}
      </div>

      {/* Content */}
      {activePlatform && (
        <div className="space-y-6">
          {/* Platform Info */}
          <div>
            <p className="text-slate-300 mb-4">
              {activePlatform.description}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="rounded-lg bg-white/5 border border-white/10 p-4">
                <div className="text-2xl font-bold text-white mb-1">
                  {requiredColumns.length}
                </div>
                <div className="text-sm text-slate-400">Required Columns</div>
              </div>
              <div className="rounded-lg bg-white/5 border border-white/10 p-4">
                <div className="text-2xl font-bold text-white mb-1">
                  {activePlatform.totalColumns}
                </div>
                <div className="text-sm text-slate-400">Total Columns</div>
              </div>
              <div className="rounded-lg bg-white/5 border border-white/10 p-4">
                <div className="text-2xl font-bold text-white mb-1">
                  {activePlatform.supportedTypes.length}
                </div>
                <div className="text-sm text-slate-400">Product Types</div>
              </div>
              <div className="rounded-lg bg-white/5 border border-white/10 p-4">
                <div className="text-2xl font-bold text-cyan-400 mb-1">
                  {aiGeneratedColumns.length}
                </div>
                <div className="text-sm text-slate-400">AI Columns</div>
              </div>
            </div>
          </div>

          {/* Download Template */}
          <div className="flex justify-center">
            <DownloadButton platform={activeTab} />
          </div>

          {/* Required Columns */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-cyan-400" />
              Required Columns
            </h4>
            <div className="space-y-3">
              {requiredColumns.map((column) => (
                <div
                  key={column.name}
                  className="rounded-lg bg-white/5 border border-white/10 p-4"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="font-semibold text-cyan-400 font-mono text-sm">
                      {column.name}
                    </div>
                    <div className="text-xs px-2 py-1 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                      {column.type}
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm mb-2">
                    {column.description}
                  </p>
                  <div className="text-xs text-slate-400">
                    <span className="font-semibold">Example:</span> {column.example}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI-Generated Columns */}
          {aiGeneratedColumns.length > 0 && (
            <div>
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                AI-Generated Columns (Optional)
              </h4>
              <p className="text-slate-300 text-sm mb-4">
                These columns will be automatically generated by AI if left empty. You can also provide your own content.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {aiGeneratedColumns.map((column) => (
                  <div
                    key={column.name}
                    className="rounded-lg bg-purple-500/5 border border-purple-500/20 p-3"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      <div className="font-semibold text-purple-400 font-mono text-sm">
                        {column.name}
                      </div>
                    </div>
                    <p className="text-slate-300 text-xs">
                      {column.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
