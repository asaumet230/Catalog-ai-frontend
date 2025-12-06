'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  Download,
  Edit,
  Package,
  Calendar,
  Store,
  Loader2,
  CheckCircle2,
  AlertCircle,
  FileText,
  Eye,
  Search,
} from 'lucide-react';
import Link from 'next/link';
import { catalogApiService } from '@/app/services';
import { downloadCatalogExcel } from '@/app/helpers';

interface CatalogProduct {
  [key: string]: any;
}

interface CatalogData {
  _id: string;
  name: string;
  description?: string;
  platform: 'woocommerce' | 'shopify';
  status: 'draft' | 'processing' | 'completed' | 'error';
  products: CatalogProduct[];
  totalProducts: number;
  markup: number;
  createdAt: string;
  updatedAt: string;
}

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    label: 'Completed',
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/50',
  },
  processing: {
    icon: Loader2,
    label: 'Processing',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/50',
  },
  error: {
    icon: AlertCircle,
    label: 'Error',
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/50',
  },
  draft: {
    icon: FileText,
    label: 'Draft',
    color: 'text-slate-400',
    bgColor: 'bg-slate-500/10',
    borderColor: 'border-slate-500/50',
  },
};

export default function CatalogDetailPage() {
  const params = useParams();
  const catalogId = params.catalogId as string;

  const [catalog, setCatalog] = useState<CatalogData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (catalogId) {
      fetchCatalog();
    }
  }, [catalogId]);

  const fetchCatalog = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await catalogApiService.getCatalog(catalogId);

      if (response.ok && response.catalog) {
        setCatalog(response.catalog);
      } else {
        setError('Failed to load catalog');
      }
    } catch (err: any) {
      console.error('Error fetching catalog:', err);
      setError(err.message || 'Failed to load catalog');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!catalog) return;

    downloadCatalogExcel({
      catalogName: catalog.name,
      platform: catalog.platform,
      products: catalog.products,
    });
  };

  const filteredProducts = catalog?.products.filter(product => {
    if (!searchQuery) return true;

    const searchLower = searchQuery.toLowerCase();
    return Object.values(product).some(value =>
      String(value).toLowerCase().includes(searchLower)
    );
  }) || [];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-cyan-400 animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Loading catalog...</p>
        </div>
      </div>
    );
  }

  if (error || !catalog) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-white mb-2">Failed to Load Catalog</h2>
          <p className="text-slate-400 mb-6">{error || 'Catalog not found'}</p>
          <Link
            href="/dashboard/catalogs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-600 text-white font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Catalogs
          </Link>
        </div>
      </div>
    );
  }

  const config = statusConfig[catalog.status];
  const StatusIcon = config.icon;

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard/catalogs"
            className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white">{catalog.name}</h1>
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${config.bgColor} ${config.borderColor}`}>
                <StatusIcon className={`w-4 h-4 ${config.color} ${catalog.status === 'processing' ? 'animate-spin' : ''}`} />
                <span className={`text-sm font-medium ${config.color}`}>
                  {config.label}
                </span>
              </div>
            </div>
            {catalog.description && (
              <p className="text-slate-400 mt-1">{catalog.description}</p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          {catalog.status === 'completed' && (
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
              <Download className="w-4 h-4" />
              Download Excel
            </button>
          )}
          <Link
            href={`/dashboard/catalogs/${catalogId}/edit`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-cyan-500/10">
              <Package className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Total Products</p>
              <p className="text-2xl font-bold text-white">{catalog.totalProducts}</p>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-purple-500/10">
              <Store className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Platform</p>
              <p className="text-2xl font-bold text-white capitalize">{catalog.platform}</p>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-green-500/10">
              <Calendar className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Created</p>
              <p className="text-lg font-semibold text-white">
                {new Intl.DateTimeFormat('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                }).format(new Date(catalog.createdAt))}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <Package className="w-5 h-5 text-cyan-400" />
            Products
            <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium">
              {filteredProducts.length}
            </span>
          </h2>

          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-slate-400 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        {/* Products Table/Grid */}
        {filteredProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <div className="space-y-3">
              {filteredProducts.slice(0, 10).map((product, index) => {
                // Extract product data based on platform structure
                let title, sku, price, imageUrl;

                if (catalog.platform === 'shopify') {
                  // Shopify hierarchical structure (from backend)
                  title = product.title || 'Untitled Product';
                  sku = product.variants?.[0]?.sku || 'N/A';
                  price = product.variants?.[0]?.price || 0;
                  imageUrl = product.images?.[0]?.src || '';
                } else {
                  // WooCommerce flat structure
                  title = product['Name'] || 'Untitled Product';
                  sku = product['SKU'] || 'N/A';
                  price = product['Regular price'] || product['Price'] || 0;
                  imageUrl = product['Images'] || '';
                }

                return (
                  <div
                    key={index}
                    className="bg-slate-800/50 rounded-lg p-4 hover:bg-slate-800/70 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        {imageUrl ? (
                          <img
                            src={imageUrl}
                            alt={title}
                            className="w-16 h-16 rounded-lg object-cover bg-slate-700"
                            onError={(e) => {
                              e.currentTarget.src = '';
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-lg bg-slate-700 flex items-center justify-center">
                            <Package className="w-6 h-6 text-slate-500" />
                          </div>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white text-xl font-medium truncate">{title}</h3>
                        <div className="flex items-center gap-4 mt-1 text-sm text-slate-400">
                          <span>SKU: {sku}</span>
                          <span>•</span>
                          <span className="text-cyan-400 font-semibold">
                            ${typeof price === 'number' ? price.toFixed(2) : price}
                          </span>
                        </div>
                      </div>

                      {/* View Details */}
                      <button
                        onClick={() => {
                          // TODO: Open product detail modal
                          console.log('View product:', product);
                        }}
                        className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                        title="View details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredProducts.length > 10 && (
              <div className="mt-6 text-center">
                <p className="text-sm text-slate-400">
                  Showing 10 of {filteredProducts.length} products
                </p>
                <button
                  onClick={handleDownload}
                  className="mt-3 text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors"
                >
                  Download full catalog to view all products
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-slate-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">
              {searchQuery ? 'No products found' : 'No products yet'}
            </h3>
            <p className="text-slate-400">
              {searchQuery ? 'Try adjusting your search query' : 'This catalog is empty'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
