import React from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { Card } from '@/app/components/ui';
import { PLATFORM_PLUGINS } from '@/app/constants';
import type { Platform } from '@/types';

interface ExportSectionProps {
  platform: Platform;
  onExportCSV: () => void;
  onExportPDF: () => void;
}

export function ExportSection({ platform, onExportCSV, onExportPDF }: ExportSectionProps) {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
      <h3 className="text-2xl font-bold text-white mb-6">Export Your Catalog</h3>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
              <FileSpreadsheet className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-white font-bold">CSV for {platform}</h4>
              <p className="text-slate-400 text-sm">Ready for bulk upload</p>
            </div>
          </div>
          <button
            onClick={onExportCSV}
            className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all inline-flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download CSV
          </button>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-white font-bold">PDF Catalog</h4>
              <p className="text-slate-400 text-sm">With QR codes & links</p>
            </div>
          </div>
          <button
            onClick={onExportPDF}
            className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            Generate PDF
          </button>
        </div>
      </div>

      <div className="mt-8 p-6 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-2xl">
        <h4 className="text-white font-bold mb-2">Recommended Plugin</h4>
        <p className="text-slate-300 mb-4">
          For best results with {platform}, we recommend{' '}
          <span className="text-emerald-400 font-semibold">{PLATFORM_PLUGINS[platform]}</span>
        </p>
        <button className="px-6 py-2 bg-emerald-500 text-white rounded-lg font-semibold hover:bg-emerald-600 transition-all">
          View Tutorial & Get 20% Off
        </button>
      </div>
    </div>
  );
}
