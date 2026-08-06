import ProductList from "@/app/components/ProductList";
import { products } from "@/data/products";

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-12rem] h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-400/25 via-violet-400/20 to-transparent blur-3xl dark:from-indigo-500/20 dark:via-violet-500/15" />
      </div>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16 sm:px-10">
        <header className="mb-14 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-600 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-400">
            Không cần cài app
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-zinc-950 sm:text-5xl dark:text-zinc-50">
            Đặt thử nội thất vào nhà bạn,{" "}
            <span className="bg-gradient-to-br from-indigo-500 to-violet-600 bg-clip-text text-transparent">
              trước khi mua
            </span>
          </h1>
          <p className="mt-4 text-base text-pretty text-zinc-600 sm:text-lg dark:text-zinc-400">
            Xem sản phẩm dạng 3D và đặt thử vào không gian thật ngay trên
            trình duyệt — chỉ cần chạm vào nút AR bên dưới mỗi sản phẩm.
          </p>
        </header>

        <ProductList products={products} />
      </main>
    </div>
  );
}
