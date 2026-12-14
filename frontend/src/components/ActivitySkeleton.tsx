export default function ActivitySkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat aktivitas kunjungan"
      className="space-y-6"
    >
      <span className="sr-only">
        Memuat aktivitas kunjungan...
      </span>

      <div
        aria-hidden="true"
        className="animate-pulse"
      >
        <div className="grid grid-cols-1 divide-y divide-line rounded-lg border border-line bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">

          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="space-y-4 p-5">
              <div className="h-3 w-24 rounded bg-zinc-200" />
              <div className="h-8 w-14 rounded bg-zinc-200" />
            </div>
          ))}

        </div>

        <div className="mt-6 overflow-hidden rounded-lg border border-line bg-white">

          <div className="flex gap-8 border-b border-line bg-zinc-50 p-4">
            <div className="h-3 w-28 rounded bg-zinc-200" />
            <div className="h-3 w-16 rounded bg-zinc-200" />
            <div className="h-3 w-16 rounded bg-zinc-200" />
          </div>

          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="grid grid-cols-3 items-center gap-6 border-b border-line px-5 py-5 last:border-b-0 sm:grid-cols-5"
            >
              <div className="space-y-2">
                <div className="h-3 w-full max-w-36 rounded bg-zinc-200" />
                <div className="h-2 w-16 rounded bg-zinc-100" />
              </div>

              <div className="h-3 w-10 rounded bg-zinc-200" />
              <div className="h-3 w-14 rounded bg-zinc-200" />

              <div className="hidden h-3 w-20 rounded bg-zinc-200 sm:block" />
              <div className="hidden h-3 w-16 rounded bg-zinc-200 sm:block" />
            </div>
          ))}

        </div>
      </div>
    </div>
  )
}