import { ProductCard } from './ProductCard';
import type { GroupedProduct } from '@/app/utils/productGrouping';

interface ProductsGridProps {
  products: GroupedProduct[];
}

export function ProductsGrid({ products }: ProductsGridProps) {
  return (
    <div className="flex flex-col gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
