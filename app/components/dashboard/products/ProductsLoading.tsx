import { Loader2 } from 'lucide-react';

export function ProductsLoading() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="text-center">
        <Loader2 className="w-10 h-10 text-cyan-400 animate-spin mx-auto mb-3" />
        <p className="text-slate-400">Loading products...</p>
      </div>
    </div>
  );
}
