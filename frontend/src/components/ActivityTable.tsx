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
            ? 'No matching activities'
            : 'No visit activities yet'}
        </h3>

        <p className="mt-2 max-w-xs text-sm text-muted">
          {hasFilters
            ? 'Try adjusting your search or filters.'
            : 'Create your first visit plan to get started.'}
        </p>

      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white">

      <div className="overflow-x-auto">

        <table className="w-full min-w-[980px] border-collapse text-left text-[13px]">

          <thead className="border-b border-line bg-zinc-50 text-muted">
            <tr>
              {[
                'Entity name',
                'Segment',
                'Region',
                'Visit date',
                'Sales',
                'Status',
                'Action',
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
                  className="transition-colors hover:bg-zinc-50/80"
                >
                  <td className="min-w-56 px-5 py-4">
                    <p className="font-medium text-ink">
                      {activity.entity.name}
                    </p>

                    <p className="mt-1 text-xs text-muted">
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
                        className={`size-1.5 rounded-full ${
                          visited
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
                        {visited ? 'Visited' : 'Not visited'}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => onChangeStatus(activity)}
                      aria-label={`Change status for ${activity.entity.name}`}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded px-1 py-1 text-xs font-medium text-brand hover:bg-blue-50"
                    >
                      <ArrowLeftRight size={13} />
                      Change
                    </button>
                  </td>

                </tr>
              )
            })}
          </tbody>

        </table>
      </div>

      <footer className="border-t border-line px-5 py-3 text-xs text-muted">
        Showing {activities.length} {activities.length === 1 ? 'activity' : 'activities'}
      </footer>

    </div>
  )
}