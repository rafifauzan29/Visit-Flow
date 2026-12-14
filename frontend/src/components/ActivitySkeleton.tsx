export default function ActivitySkeleton() {
  return (
    <div role="status" className="visit-skeleton">
      <span className="sr-only">Memuat aktivitas kunjungan...</span>
      <div aria-hidden="true" className="animate-pulse">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="visit-skeleton-row">
            <span />
            <span />
            <span />
            <span />
          </div>
        ))}
      </div>
    </div>
  )
}
