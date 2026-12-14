import type { VisitStatus } from '../types'

export default function VisitStatusBadge({ status }: { status: VisitStatus }) {
  const visited = status === 'VISITED'

  return (
    <span className={`visit-status ${visited ? 'visit-status-complete' : 'visit-status-pending'}`}>
      {visited ? 'Sudah dikunjungi' : 'Belum dikunjungi'}
    </span>
  )
}
