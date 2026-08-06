import ProductCard from "@/app/components/ProductCard";
import type { Product } from "@/data/products";

type ProductListProps = {
  products: Product[];
};

export default function ProductList({ products }: ProductListProps) {
  if (products.length === 0) {
    return (
      <p className="text-zinc-500 dark:text-zinc-400">
        Chưa có sản phẩm nào. Thêm sản phẩm vào{" "}
        <code className="rounded bg-zinc-200 px-1.5 py-0.5 dark:bg-zinc-800">
          data/products.ts
        </code>{" "}
        để hiển thị tại đây.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </ul>
  );
}
