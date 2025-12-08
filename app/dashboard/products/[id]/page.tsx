'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
    ArrowLeft,
    Package,
    Layers,
    Tag,
    Calendar,
    Store,
    ExternalLink,
    ShoppingBag,
    Info,
    CheckCircle2,
    AlertCircle,
    Loader2,
    Archive,
    FileText
} from 'lucide-react';
import { productApiService } from '@/app/services';
import type { Platform } from '@/app/config/platforms.config';

interface ProductDetail {
    id: string;
    name: string;
    sku: string;
    description: string;
    price: number;
    compareAtPrice?: number;
    images: string[];
    status: 'active' | 'draft' | 'archived' | 'out_of_stock';
    stock?: number;
    platform: Platform;
    catalogId: string;
    catalogName: string;
    vendor?: string;
    type?: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
    variants?: any[];
    raw: any;
}

const statusConfig = {
    active: {
        icon: CheckCircle2,
        label: 'Active',
        color: 'text-emerald-400',
        bgColor: 'bg-emerald-500/10',
        borderColor: 'border-emerald-500/50',
    },
    draft: {
        icon: FileText,
        label: 'Draft',
        color: 'text-slate-400',
        bgColor: 'bg-slate-500/10',
        borderColor: 'border-slate-500/50',
    },
    archived: {
        icon: Archive,
        label: 'Archived',
        color: 'text-orange-400',
        bgColor: 'bg-orange-500/10',
        borderColor: 'border-orange-500/50',
    },
    out_of_stock: {
        icon: AlertCircle,
        label: 'Out of Stock',
        color: 'text-red-400',
        bgColor: 'bg-red-500/10',
        borderColor: 'border-red-500/50',
    },
};

export default function ProductDetailPage() {
    const params = useParams();
    const id = params.id as string;
    const [product, setProduct] = useState<ProductDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    useEffect(() => {
        if (id) {
            fetchProduct();
        }
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await productApiService.getProductById(id);

            if (data && data.product) {
                setProduct(normalizeProduct(data.product));
            } else {
                setError('Product not found');
            }
        } catch (err: any) {
            console.error('Error fetching product:', err);
            setError(err.message || 'Failed to load product');
        } finally {
            setLoading(false);
        }
    };

    const normalizeProduct = (data: any): ProductDetail => {
        // Determine platform based on data structure
        // Shopify usually has 'variants', 'options', 'body_html'
        // WooCommerce usually has 'short_description', 'attributes', 'related_ids'
        const isShopify = data.catalog?.platform === 'shopify' || !!data.variants || !!data.body_html;
        const platform: Platform = isShopify ? 'shopify' : 'woocommerce';

        let normalized: ProductDetail;

        if (platform === 'shopify') {
            normalized = {
                id: data.id?.toString() || id,
                name: data.title || 'Untitled Product',
                sku: data.variants?.[0]?.sku || 'N/A',
                description: data.body_html || data.description || '',
                price: parseFloat(data.variants?.[0]?.price || '0'),
                compareAtPrice: data.variants?.[0]?.compare_at_price ? parseFloat(data.variants[0].compare_at_price) : undefined,
                images: data.images?.map((img: any) => img.src) || [],
                status: (data.status || 'active') as any,
                stock: data.variants?.[0]?.inventory_quantity,
                platform: 'shopify',
                catalogId: data.catalogId,
                catalogName: data.catalogName || 'Unknown Catalog',
                vendor: data.vendor,
                type: data.product_type,
                tags: typeof data.tags === 'string' ? data.tags.split(',').map((t: string) => t.trim()) : (data.tags || []),
                createdAt: new Date(data.created_at || new Date()),
                updatedAt: new Date(data.updated_at || new Date()),
                variants: data.variants || [],
                raw: data
            };
        } else {
            // WooCommerce
            const images = [];
            if (Array.isArray(data.images)) {
                images.push(...data.images.map((img: any) => img.src));
            } else if (data.Images) {
                images.push(data.Images); // Sometimes flat CSV data has 'Images' column
            }

            normalized = {
                id: data.id?.toString() || id,
                name: data.name || data.Name || 'Untitled Product',
                sku: data.sku || data.SKU || 'N/A',
                description: data.description || data.Description || '',
                price: parseFloat(data.price || data['Regular price'] || data.Price || '0'),
                compareAtPrice: data.regular_price ? parseFloat(data.regular_price) : undefined,
                images: images,
                status: (data.status || 'active') as any,
                stock: data.stock_quantity || data.Stock,
                platform: 'woocommerce',
                catalogId: data.catalogId,
                catalogName: data.catalogName || 'Unknown Catalog',
                vendor: 'WooCommerce Store', // Often not explicit in simple exports
                type: data.type || data.Type,
                tags: data.tags?.map((t: any) => t.name) || [],
                createdAt: new Date(data.date_created || new Date()),
                updatedAt: new Date(data.date_modified || new Date()),
                variants: [], // WooCommerce variations are often separate or handled differently
                raw: data
            };
        }

        // Set initial selected image
        if (normalized.images.length > 0) {
            setSelectedImage(normalized.images[0]);
        }

        return normalized;
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 text-cyan-400 animate-spin mx-auto mb-4" />
                    <p className="text-slate-400">Loading product...</p>
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="text-center max-w-md">
                    <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
                    <h2 className="text-xl font-semibold text-white mb-2">Failed to Load Product</h2>
                    <p className="text-slate-400 mb-6">{error || 'Product not found'}</p>
                    <Link
                        href="/dashboard/products"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-600 text-white font-medium transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Products
                    </Link>
                </div>
            </div>
        );
    }

    const config = statusConfig[product.status] || statusConfig.active;
    const StatusIcon = config.icon;

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex items-start gap-4">
                    <Link
                        href="/dashboard/products"
                        className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors mt-1"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div className="space-y-2">
                        <h1 className="text-2xl font-bold text-white leading-tight">{product.name}</h1>
                        <div className="flex items-center gap-3">
                            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${config.bgColor} ${config.borderColor}`}>
                                <StatusIcon className={`w-3.5 h-3.5 ${config.color}`} />
                                <span className={`text-xs font-medium ${config.color}`}>{config.label}</span>
                            </div>
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                                {product.platform === 'shopify' ? (
                                    <ShoppingBag className="w-3.5 h-3.5 text-green-400" />
                                ) : (
                                    <Store className="w-3.5 h-3.5 text-purple-400" />
                                )}
                                <span className="text-xs font-medium text-slate-300 capitalize">{product.platform}</span>
                            </div>
                            <span className="text-xs text-slate-500">
                                ID: {product.id}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors text-sm font-medium">
                        Edit Product
                    </button>
                    <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-medium transition-colors">
                        <ExternalLink className="w-4 h-4" />
                        View on Store
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Gallery */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
                        <div className="aspect-video w-full rounded-lg overflow-hidden bg-slate-900/50 mb-4 border border-white/5 flex items-center justify-center">
                            {selectedImage ? (
                                <img src={selectedImage} alt={product.name} className="w-full h-full object-contain" />
                            ) : (
                                <Package className="w-16 h-16 text-slate-600" />
                            )}
                        </div>
                        {product.images.length > 0 && (
                            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10">
                                {product.images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(img)}
                                        className={`relative w-20 h-20 shrink-0 rounded-lg overflow-hidden border transition-all ${selectedImage === img ? 'border-cyan-500 ring-2 ring-cyan-500/20' : 'border-white/10 hover:border-white/30'
                                            }`}
                                    >
                                        <img src={img} alt={`Product ${idx}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Description */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
                        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <FileText className="w-5 h-5 text-cyan-400" />
                            Description
                        </h2>
                        <div
                            className="prose prose-invert prose-sm max-w-none text-slate-300"
                            dangerouslySetInnerHTML={{ __html: product.description }}
                        />
                    </div>

                    {/* Variants (Shopify Only) */}
                    {product.platform === 'shopify' && product.variants && product.variants.length > 0 && (
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden">
                            <div className="p-6 border-b border-white/10">
                                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                                    <Layers className="w-5 h-5 text-purple-400" />
                                    Variants ({product.variants.length})
                                </h2>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-slate-400">
                                    <thead className="bg-white/5 text-slate-200 uppercase text-xs">
                                        <tr>
                                            <th className="px-6 py-3 font-medium">Variant</th>
                                            <th className="px-6 py-3 font-medium">SKU</th>
                                            <th className="px-6 py-3 font-medium">Price</th>
                                            <th className="px-6 py-3 font-medium">Inventory</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {product.variants.map((variant: any) => (
                                            <tr key={variant.id} className="hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-4 font-medium text-white">{variant.title}</td>
                                                <td className="px-6 py-4">{variant.sku}</td>
                                                <td className="px-6 py-4">${variant.price}</td>
                                                <td className="px-6 py-4">
                                                    {variant.inventory_quantity} in stock
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                </div>

                {/* Sidebar */}
                <div className="space-y-6">

                    {/* Pricing Card */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
                        <h3 className="text-sm font-medium text-slate-400 mb-4">Pricing</h3>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold text-white">
                                ${product.price.toFixed(2)}
                            </span>
                            {product.compareAtPrice && (
                                <span className="text-lg text-slate-500 line-through">
                                    ${product.compareAtPrice.toFixed(2)}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Organization */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
                        <h3 className="text-sm font-medium text-slate-400 mb-4">Organization</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-slate-500 block mb-1">Vendor</label>
                                <div className="text-sm text-white font-medium">{product.vendor || 'N/A'}</div>
                            </div>
                            <div>
                                <label className="text-xs text-slate-500 block mb-1">Product Type</label>
                                <div className="text-sm text-white font-medium">{product.type || 'N/A'}</div>
                            </div>
                            <div>
                                <label className="text-xs text-slate-500 block mb-2">Tags</label>
                                <div className="flex flex-wrap gap-2">
                                    {product.tags.length > 0 ? (
                                        product.tags.map(tag => (
                                            <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300">
                                                <Tag className="w-3 h-3 text-cyan-400" />
                                                {tag}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-sm text-slate-500">No tags</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Inventory */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
                        <h3 className="text-sm font-medium text-slate-400 mb-4">Inventory</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-sm text-slate-400">SKU</span>
                                <span className="text-sm text-white font-medium">{product.sku}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-slate-400">Stock Status</span>
                                <span className={`text-sm font-medium ${product.stock && product.stock > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                    {product.stock && product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                                </span>
                            </div>
                            {product.stock !== undefined && (
                                <div className="flex justify-between">
                                    <span className="text-sm text-slate-400">Quantity</span>
                                    <span className="text-sm text-white font-medium">{product.stock}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Metadata */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
                        <h3 className="text-sm font-medium text-slate-400 mb-4">Metadata</h3>
                        <div className="space-y-4 text-sm">
                            <div className="flex items-center gap-3 text-slate-400">
                                <Calendar className="w-4 h-4" />
                                <span>Created {product.createdAt.toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-400">
                                <Info className="w-4 h-4" />
                                <span>Updated {product.updatedAt.toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-400">
                                <Package className="w-4 h-4" />
                                <span>Catalog: {product.catalogName}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
