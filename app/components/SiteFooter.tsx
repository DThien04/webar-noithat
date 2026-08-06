export default function SiteFooter() {
  return (
    <footer className="border-t border-black/[.08] dark:border-white/[.08]">
      <div className="mx-auto w-full max-w-6xl px-6 py-8 text-sm text-zinc-500 sm:px-10 dark:text-zinc-500">
        © {new Date().getFullYear()} Nội thất AR. Xoay, phóng to và đặt thử
        sản phẩm ngay trong không gian của bạn.
      </div>
    </footer>
  );
}
