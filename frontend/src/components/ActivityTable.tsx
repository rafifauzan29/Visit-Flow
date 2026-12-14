import {
  ArrowLeftRight,
  ClipboardList,
} from 'lucide-react'

import { formatVisitDate } from '../utils/format'
import type { Activity } from '../types'

interface ActivityTableProps {
  activities: Activity[]
  hasFilters: boolean
  onChangeStatus: (activity: Activity) => void
}

export default function ActivityTable({
  activities,
  hasFilters,
  onChangeStatus,
}: ActivityTableProps) {
  if (activities.length === 0) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-line bg-white px-6 py-12 text-center">

        <div className="mb-4 flex size-11 items-center justify-center rounded-lg border border-line text-muted">
          <ClipboardList size={21} strokeWidth={1.5} />
        </div>

        <h3 className="text-sm font-semibold">
          {hasFilters
            ? 'Tidak ada kunjungan yang sesuai'
            : 'Belum ada aktivitas kunjungan'}
        </h3>

        <p className="mt-2 max-w-xs text-sm text-muted">
          {hasFilters
            ? 'Coba sesuaikan pencarian atau filter.'
            : 'Tambahkan rencana kunjungan pertama untuk memulai.'}
        </p>

      </div>
    )
  }

  return (
    <div className="bg-white">

      <div className="overflow-x-auto">

        <table className="w-full min-w-[1020px] border-collapse text-left text-[13px]">

          <thead className="border-b border-line bg-zinc-50 text-muted">
            <tr>
              {[
                'Nama entitas',
                'Segmen',
                'Wilayah',
                'Tanggal kunjungan',
                'Sales',
                'Status',
                'Aksi',
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="whitespace-nowrap px-5 py-3 font-medium"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-line">
            {activities.map((activity) => {
              const visited = activity.status === 'VISITED'

              return (
                <tr
                  key={activity.id}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-line bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-brand"
                >
                  <td className="min-w-56 px-5 py-4">
                    <p className="font-medium text-ink">
                      {activity.entity.name}
                    </p>

                    <p className="mt-0.5 text-xs text-muted">
                      {activity.entity.type}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    {activity.segment}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-zinc-600">
                    {activity.entity.region}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 tabular-nums text-zinc-600">
                    {formatVisitDate(activity.visit_date)}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-zinc-600">
                    {activity.sales_name}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`size-1.5 rounded-full ${visited
                          ? 'bg-positive'
                          : 'bg-pending'
                          }`}
                      />

                      <span
                        className={
                          visited
                            ? 'text-positive'
                            : 'text-pending'
                        }
                      >
                        {visited ? 'Sudah dikunjungi' : 'Belum dikunjungi'}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => onChangeStatus(activity)}
                      aria-label={`Ubah status untuk ${activity.entity.name}`}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded px-1 py-1 text-xs font-medium text-brand hover:bg-blue-50"
                    >
                      <ArrowLeftRight size={13} />
                      Ubah
                    </button>
                  </td>

                </tr>
              )
            })}
          </tbody>

        </table>
      </div>

      <footer className="border-t border-line px-5 py-3 text-xs text-muted">
        Menampilkan {activities.length} kunjungan
      </footer>

    </div>
  )
}