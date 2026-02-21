'use client';

import {
  Eye,
  Download,
  Trash2,
  MoreVertical,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  FolderKanban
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
  const [imageError, setImageError] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const config = statusConfig[catalog.status];
  const StatusIcon = config.icon;
  const coverImage = (catalog.imageUrl && catalog.imageUrl.trim()) ||
    (catalog.coverImage && catalog.coverImage.trim()) ||
    '/images/no-image.webp';
  const description =
    catalog.description ||
    `${catalog.platform} catalog created on ${new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(catalog.createdAt))}`;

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
        {/* Left: Catalog Info with cover */}
        <div className="flex-1 min-w-0 pr-24 flex gap-4">
          <div className="w-20 h-20 rounded-xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
            <img
              src={imageError ? '/images/no-image.webp' : coverImage}
              alt={catalog.name}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          </div>
          <div className="flex-1 min-w-0">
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
            <p className="text-sm text-slate-300 line-clamp-2 mb-2">{description}</p>
            <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-300 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-200 font-medium whitespace-nowrap">
                <span className="text-white">{catalog.productCount}</span>
                products
              </span>
              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-200 capitalize font-medium whitespace-nowrap">
                {catalog.platform}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 font-medium whitespace-nowrap">
                {formattedDate}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 relative z-10">
          {/* Quick Actions - Desktop */}
          <div className="hidden md:flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Link
              href={`/dashboard/catalogs/${catalog.id}`}
              className="p-2.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
              aria-label="View catalog"
            >
              <Eye className="w-5 h-5" />
            </Link>
            {catalog.status === 'completed' && onDownload && (
              <button
                onClick={() => onDownload(catalog.id)}
                className="p-2.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                aria-label="Download catalog"
              >
                <Download className="w-5 h-5" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(catalog.id)}
                className="p-2.5 rounded-lg hover:bg-red-500/10 text-slate-300 hover:text-red-400 transition-colors"
                aria-label="Delete catalog"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Menu Button - Mobile only */}
          <div className="relative md:hidden" ref={menuRef}>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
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
