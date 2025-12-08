'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Boxes, PackageSearch, Sparkles, Plus } from 'lucide-react';
import type { ProductListItem } from '@/app/interfaces';
import {
  ProductsFilters,
  ProductsGrid,
  Pagination,
  ProductsLoading,
  ProductsEmpty,
} from '@/app/components/dashboard/products';
import { productApiService } from '@/app/services';
import { groupVariableProducts, type GroupedProduct } from '@/app/utils/productGrouping';

const PAGE_SIZE = 10;

export default function ProductsPage() {
  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [groupedProducts, setGroupedProducts] = useState<GroupedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchValue, setSearchValue] = useState('');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [catalogFilter, setCatalogFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const fetchProducts = async (page: number) => {
    try {
      setLoading(true);
      const response = await productApiService.getProducts({
        page,
        limit: PAGE_SIZE,
        search: searchValue || undefined,
        platform: platformFilter !== 'all' ? (platformFilter as 'shopify' | 'woocommerce') : undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined,
        catalogId: catalogFilter !== 'all' ? catalogFilter : undefined,
      });

      if (response?.products) {
        const normalized = response.products.map((product: any) => ({
          ...product,
          updatedAt: product.updatedAt ? new Date(product.updatedAt) : new Date(),
        }));

        console.log('='.repeat(80));
        console.log('🚀 PRODUCTS PAGE: Starting grouping process');
        console.log('📦 Total products received:', normalized.length);
        console.log('Sample products:', normalized.slice(0, 3).map((p: any) => ({ name: p.name, sku: p.sku })));
        console.log('='.repeat(80));

        setProducts(normalized);

        // Group variable products
        const grouped = groupVariableProducts(normalized);

        console.log('='.repeat(80));
        console.log('✅ PRODUCTS PAGE: Grouping complete');
        console.log('📊 Grouped products:', grouped.length);
        console.log('Sample grouped:', grouped.slice(0, 3).map((p: any) => ({
          name: p.name,
          sku: p.sku,
          isParent: p.isParent,
          variantCount: p.variantCount
        })));
        console.log('='.repeat(80));

        setGroupedProducts(grouped);

        setTotalPages(response.totalPages || 1);
        setTotalProducts(response.total || normalized.length);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(currentPage);
  }, [currentPage, searchValue, platformFilter, statusFilter, catalogFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchValue, platformFilter, statusFilter, catalogFilter]);

  const catalogOptions = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((product) => {
      map.set(product.catalogId, product.catalogName);
    });
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [products]);

  const isFiltered =
    searchValue !== '' || platformFilter !== 'all' || statusFilter !== 'all' || catalogFilter !== 'all';

  if (loading) {
    return <ProductsLoading />;
  }

  return (
    <div className="space-y-8 p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-white">Products</h1>
          <p className="text-slate-400">
            Explore all products across your catalogs and platforms.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/dashboard/catalogs/generate"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            Generate Catalog
          </Link>
          <Link
            href="/dashboard/catalogs"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Import Products
          </Link>
        </div>
      </div>

      <ProductsFilters
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        platform={platformFilter}
        onPlatformChange={setPlatformFilter}
        status={statusFilter}
        onStatusChange={setStatusFilter}
        catalog={catalogFilter}
        onCatalogChange={setCatalogFilter}
        catalogOptions={catalogOptions}
      />

      <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <PackageSearch className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-semibold text-white">Results</h2>
            <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium">
              {groupedProducts.length} products
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400">
            <Boxes className="w-4 h-4 text-cyan-400" />
            <span>Showing page {currentPage} of {totalPages}</span>
          </div>
        </div>

        {groupedProducts.length > 0 ? (
          <>
            <ProductsGrid products={groupedProducts} />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        ) : (
          <ProductsEmpty isFiltered={isFiltered} />
        )}
      </div>
    </div>
  );
}
