import ModelViewer from "@/app/components/ModelViewer";
import { formatPrice } from "@/lib/format-price";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="group overflow-hidden rounded-3xl border border-black/[.08] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-950/5 dark:border-white/[.1] dark:bg-zinc-950 dark:hover:shadow-black/40">
      <div className="relative aspect-square w-full bg-gradient-to-b from-zinc-100 to-zinc-50 dark:from-zinc-900 dark:to-zinc-900/60">
        <ModelViewer
          src={product.modelUrl}
          iosSrc={product.iosModelUrl}
          alt={product.name}
          poster={product.imageUrl}
        />
      </div>
      <div className="flex items-start justify-between gap-3 border-t border-black/[.06] p-5 dark:border-white/[.08]">
        <div>
          <h2 className="font-medium text-zinc-950 dark:text-zinc-50">
            {product.name}
          </h2>
          {product.description && (
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              {product.description}
            </p>
          )}
        </div>
        <span className="shrink-0 rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium whitespace-nowrap text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
          {formatPrice(product.price)}
        </span>
      </div>
    </li>
  );
}
