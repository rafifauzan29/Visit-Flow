export default function ActivitySkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat aktivitas kunjungan"
      className="overflow-hidden"
    >

      <span className="sr-only">
        Memuat aktivitas kunjungan...
      </span>

      <div
        aria-hidden="true"
        className="min-w-[900px] animate-pulse"
      >

        <div className="grid grid-cols-[2fr_0.7fr_1fr_1fr_0.8fr_1.2fr_0.6fr] gap-5 border-b border-line bg-slate-50 px-4 py-3">

          {Array.from({ length: 7 }, (_, index) => (
            <div
              key={index}
              className="h-2.5 w-14 rounded bg-zinc-200"
            />
          ))}

        </div>

        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="grid grid-cols-[2fr_0.7fr_1fr_1fr_0.8fr_1.2fr_0.6fr] items-center gap-5 border-b border-line px-4 py-4 last:border-b-0"
          >

            <div className="space-y-2">
              <div className="h-3 w-4/5 rounded bg-zinc-200" />
              <div className="h-2 w-16 rounded bg-zinc-100" />
            </div>

            <div className="h-3 w-8 rounded bg-zinc-200" />
            <div className="h-3 w-16 rounded bg-zinc-200" />
            <div className="h-3 w-20 rounded bg-zinc-200" />
            <div className="h-3 w-10 rounded bg-zinc-200" />
            <div className="h-3 w-24 rounded bg-zinc-200" />
            <div className="h-7 w-12 rounded bg-zinc-100" />

          </div>
        ))}

      </div>

    </div>
  )
}