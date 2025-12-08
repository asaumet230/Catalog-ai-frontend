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
import { catalogApiService, productApiService } from '@/app/services';
import { downloadCatalogExcel } from '@/app/helpers';
import type { ProductListItem, ProductStatus } from '@/app/interfaces';
import { ProductsGrid } from '@/app/components/dashboard/products';
import { groupVariableProducts, type GroupedProduct } from '@/app/utils/productGrouping';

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
  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (catalogId) {
      fetchCatalog();
      fetchProducts();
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

  const fetchProducts = async () => {
    try {
      console.log('🔍 Fetching products for catalog:', catalogId);

      const response = await productApiService.getProducts({
        page: 1,
        limit: 100, // Max limit allowed by backend
        catalogId: catalogId,
      });

      if (response?.products) {
        const normalized = response.products.map((product: any) => ({
          ...product,
          updatedAt: product.updatedAt ? new Date(product.updatedAt) : new Date(),
        }));

        console.log('✅ Products fetched:', normalized.length);
        console.log('Sample products:', normalized.slice(0, 3).map((p: any) => ({ name: p.name, sku: p.sku })));

        setProducts(normalized);
      }
    } catch (err: any) {
      console.error('Error fetching products:', err);
    }
  };

  const normalizeProducts = (products: CatalogProduct[], platform: 'shopify' | 'woocommerce'): ProductListItem[] => {
    const normalized: ProductListItem[] = [];

    console.log('🔧 Normalizing products:', {
      platform,
      totalProducts: products.length,
      sampleProduct: products[0]
    });

    products.forEach((product, index) => {
      const mongoId = product._id?.toString();

      if (platform === 'shopify') {
        // Para Shopify, expandir todas las variantes
        const variants = product.variants || [];
        const baseTitle = product.title || 'Untitled Product';
        const description = typeof product.body_html === 'string' ? product.body_html : (product.description || '');
        const baseImageUrl = product.images?.[0]?.src || '';
        const baseStatus = (product.status || 'active') as ProductStatus;

        if (variants.length > 0) {
          // Crear un ProductListItem por cada variante
          variants.forEach((variant: any, variantIndex: number) => {
            const variantTitle = variant.title && variant.title !== 'Default Title'
              ? `${baseTitle} - ${variant.title}`
              : baseTitle;

            normalized.push({
              id: variant.id?.toString() || `${product.id}-${variantIndex}`,
              name: variantTitle,
              sku: variant.sku || 'N/A',
              price: parseFloat(variant.price || '0'),
              description,
              imageUrl: baseImageUrl,
              catalogId: catalogId,
              catalogName: catalog?.name || '',
              platform,
              status: baseStatus,
              stock: variant.inventory_quantity,
              updatedAt: new Date(),
              productId: mongoId, // Link to parent product
              raw: { ...product, currentVariant: variant }
            });
          });
        } else {
          // Sin variantes, crear un solo producto
          normalized.push({
            id: product.id?.toString() || `temp-${index}`,
            name: baseTitle,
            sku: 'N/A',
            price: 0,
            description,
            imageUrl: baseImageUrl,
            catalogId: catalogId,
            catalogName: catalog?.name || '',
            platform,
            status: baseStatus,
            stock: undefined,
            updatedAt: new Date(),
            productId: mongoId,
            raw: product
          });
        }
      } else {
        // WooCommerce - mantener lógica actual
        const id = product._id?.toString() || product.id?.toString() || `temp-${index}`;
        const name = product.name || product.Name || 'Untitled Product';
        const sku = product.sku || product.SKU || 'N/A';
        const price = parseFloat(product.price || product['Regular price'] || product['Price'] || '0');
        const imageUrl = product.images?.[0]?.src || product.images || product['Images'] || '';
        const stock = product.stock_quantity || product.Stock || undefined;
        const status = (product.status || 'active') as ProductStatus;
        const description = product.description || product['Description'] || '';

        if (index < 3) {
          console.log(`  📦 WooCommerce Product ${index + 1}:`, {
            name,
            sku,
            price,
            id,
            hasVariations: !!product.variations,
            variationsCount: product.variations?.length,
            rawProduct: product
          });
        }

        normalized.push({
          id,
          name,
          sku,
          price,
          description,
          imageUrl,
          catalogId: catalogId,
          catalogName: catalog?.name || '',
          platform,
          status,
          stock,
          updatedAt: new Date(),
          productId: mongoId,
          raw: product
        });
      }
    });

    return normalized;
  };

  const handleDownload = () => {
    if (!catalog) return;

    downloadCatalogExcel({
      catalogName: catalog.name,
      platform: catalog.platform,
      products: catalog.products,
    });
  };

  const filteredProducts = products.filter(product => {
    if (!searchQuery) return true;

    const searchLower = searchQuery.toLowerCase();
    return (
      product.name.toLowerCase().includes(searchLower) ||
      product.sku.toLowerCase().includes(searchLower)
    );
  });

  console.log('🔍 Catalog Detail - Before grouping:', filteredProducts.length, 'products');
  const groupedProducts = groupVariableProducts(filteredProducts);
  console.log('✅ Catalog Detail - After grouping:', groupedProducts.length, 'grouped products');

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
              <p className="text-2xl font-bold text-white">{groupedProducts.length}</p>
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
              {groupedProducts.length}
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
        {groupedProducts.length > 0 ? (
          <div>
            <ProductsGrid products={groupedProducts} />

            {groupedProducts.length > 10 && (
              <div className="mt-8 text-center">
                <p className="text-sm text-slate-400">
                  Showing all {groupedProducts.length} products
                </p>
                <button
                  onClick={handleDownload}
                  className="mt-3 text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors"
                >
                  Download Excel to view raw data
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
