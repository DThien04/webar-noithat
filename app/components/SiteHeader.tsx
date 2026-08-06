export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-black/[.08] bg-white/80 backdrop-blur-md dark:border-white/[.08] dark:bg-black/60">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white shadow-sm shadow-indigo-500/30">
            AR
          </span>
          <span className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Nội thất AR
          </span>
        </div>
        <span className="hidden rounded-full border border-black/[.08] px-3 py-1 text-xs font-medium text-zinc-500 sm:inline dark:border-white/[.145] dark:text-zinc-400">
          Xem trước bằng thực tế tăng cường
        </span>
      </div>
    </header>
  );
}
