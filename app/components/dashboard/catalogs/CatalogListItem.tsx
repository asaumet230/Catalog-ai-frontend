'use client';

import {
  Eye,
  Edit,
  Download,
  Trash2,
  MoreVertical,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText
} from 'lucide-react';
import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import type { CatalogListItem as CatalogItem } from '@/app/interfaces';

interface CatalogListItemProps {
  catalog: CatalogItem;
  onDelete?: (id: string) => void;
  onDownload?: (id: string) => void;
}

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    label: 'Completed',
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
  },
  processing: {
    icon: Clock,
    label: 'Processing',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
  },
  error: {
    icon: AlertCircle,
    label: 'Error',
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
  },
  draft: {
    icon: FileText,
    label: 'Draft',
    color: 'text-slate-400',
    bgColor: 'bg-slate-500/10',
  },
  queued: {
    icon: Clock,
    label: 'Queued',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
  },
};

export function CatalogListItem({ catalog, onDelete, onDownload }: CatalogListItemProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const config = statusConfig[catalog.status];
  const StatusIcon = config.icon;

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(catalog.createdAt));

  // Close menu on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`card-base p-5 hover:bg-white/[0.07] transition-all duration-200 group relative ${isMenuOpen ? 'z-50' : 'z-10'}`}>
      {/* Match Score Badge - Top Right */}
      {catalog.confidenceScore > 0 && (
        <div className="absolute top-2 right-2">
          <div className="px-1 py-0.5 rounded-md bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/40 backdrop-blur-sm">
            <span className="text-cyan-400 font-semibold text-xs">
              {catalog.confidenceScore}% match
            </span>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-4 mt-3">
        {/* Left: Catalog Info */}
        <div className="flex-1 min-w-0 pr-24">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-white truncate">
              {catalog.name}
            </h3>
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${config.bgColor}`}>
              <StatusIcon className={`w-3.5 h-3.5 ${config.color}`} />
              <span className={`text-xs font-medium ${config.color}`}>
                {config.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="font-medium text-white">{catalog.productCount}</span>
              products
            </span>
            <span>•</span>
            <span>{catalog.platform}</span>
            <span>•</span>
            <span>{formattedDate}</span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 relative z-10">
          {/* Quick Actions - Desktop */}
          <div className="hidden md:flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Link
              href={`/dashboard/catalogs/${catalog.id}`}
              className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
              title="View details"
            >
              <Eye className="w-4 h-4" />
            </Link>
            <Link
              href={`/dashboard/catalogs/${catalog.id}/edit`}
              className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
              title="Edit catalog"
            >
              <Edit className="w-4 h-4" />
            </Link>
            {catalog.status === 'completed' && onDownload && (
              <button
                onClick={() => onDownload(catalog.id)}
                className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                title="Download catalog"
              >
                <Download className="w-4 h-4" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(catalog.id)}
                className="p-2 rounded-lg hover:bg-red-500/10 text-slate-300 hover:text-red-400 transition-colors"
                title="Delete catalog"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Menu Button - Mobile & Desktop */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors md:opacity-0 md:group-hover:opacity-100"
            >
              <MoreVertical className="w-5 h-5" />
            </button>

            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 py-2 bg-slate-800 border border-white/10 rounded-xl shadow-xl z-50">
                <Link
                  href={`/dashboard/catalogs/${catalog.id}`}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Eye className="w-4 h-4" />
                  View Details
                </Link>
                <Link
                  href={`/dashboard/catalogs/${catalog.id}/edit`}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Edit className="w-4 h-4" />
                  Edit Catalog
                </Link>
                {catalog.status === 'completed' && onDownload && (
                  <button
                    onClick={() => {
                      onDownload(catalog.id);
                      setIsMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                )}
                {onDelete && (
                  <>
                    <div className="h-px bg-white/10 my-2" />
                    <button
                      onClick={() => {
                        onDelete(catalog.id);
                        setIsMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
