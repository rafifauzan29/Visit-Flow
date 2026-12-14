import { ArrowLeftRight, Building2, ClipboardList, Landmark, Plus, SearchX } from 'lucide-react'

import VisitStatusBadge from './VisitStatusBadge'
import { formatVisitDate } from '../utils/format'
import type { Activity } from '../types'

interface ActivityTableProps {
  activities: Activity[]
  hasFilters: boolean
  onAdd: () => void
  onChangeStatus: (activity: Activity) => void
}

function EntityIdentity({ activity }: { activity: Activity }) {
  const government = activity.segment === 'B2G'
  const Icon = government ? Landmark : Building2

  return (
    <div className="visit-entity">
      <span className={`vf-tile vf-tile-${government ? 'teal' : 'blue'}`} aria-hidden="true"><Icon size={18} /></span>
      <div className="min-w-0">
        <p className="visit-entity-name">{activity.entity.name}</p>
        <p className="visit-entity-type">{activity.entity.type}</p>
      </div>
    </div>
  )
}

function VisitDate({ value }: { value: string }) {
  return <time dateTime={value} className="visit-date">{formatVisitDate(value)}</time>
}

export default function ActivityTable({ activities, hasFilters, onAdd, onChangeStatus }: ActivityTableProps) {
  if (activities.length === 0) {
    const Icon = hasFilters ? SearchX : ClipboardList

    return (
      <div className="activity-state">
        <span className="vf-tile vf-tile-blue" aria-hidden="true"><Icon size={22} /></span>
        <h3>{hasFilters ? 'Tidak ada kunjungan yang sesuai' : 'Belum ada kunjungan'}</h3>
        <p>{hasFilters ? 'Coba kata kunci lain atau atur ulang filter.' : 'Tambahkan rencana kunjungan pertama untuk memulai.'}</p>
        {!hasFilters && (
          <button type="button" className="vf-button vf-button-primary" onClick={onAdd}>
            <Plus size={17} aria-hidden="true" /> Tambah kunjungan
          </button>
        )}
      </div>
    )
  }

  function statusAction(activity: Activity) {
    return (
      <button
        type="button"
        className="vf-button visit-action"
        aria-label={`Ubah status untuk ${activity.entity.name}, ${formatVisitDate(activity.visit_date)}`}
        onClick={() => onChangeStatus(activity)}
      >
        <ArrowLeftRight size={14} aria-hidden="true" /> Ubah
      </button>
    )
  }

  return (
    <>
      <table className="visit-table" aria-labelledby="visit-list-title">
        <thead>
          <tr>
            <th scope="col">Nama entitas</th>
            <th scope="col">Segmen</th>
            <th scope="col">Wilayah</th>
            <th scope="col">Tanggal</th>
            <th scope="col">Sales</th>
            <th scope="col">Status</th>
            <th scope="col" className="visit-action-cell">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <tr key={activity.id}>
              <td><EntityIdentity activity={activity} /></td>
              <td><span className="visit-segment">{activity.segment}</span></td>
              <td>{activity.entity.region}</td>
              <td><VisitDate value={activity.visit_date} /></td>
              <td>{activity.sales_name}</td>
              <td><VisitStatusBadge status={activity.status} /></td>
              <td className="visit-action-cell">{statusAction(activity)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul role="list" className="visit-cards" aria-labelledby="visit-list-title">
        {activities.map((activity) => (
          <li key={activity.id} className="visit-card">
            <div className="visit-card-heading">
              <EntityIdentity activity={activity} />
              <span className="visit-segment">{activity.segment}</span>
            </div>
            <dl className="visit-card-details">
              <div><dt>Tanggal</dt><dd><VisitDate value={activity.visit_date} /></dd></div>
              <div><dt>Wilayah</dt><dd>{activity.entity.region}</dd></div>
              <div><dt>Sales</dt><dd>{activity.sales_name}</dd></div>
            </dl>
            <div className="visit-card-footer">
              <VisitStatusBadge status={activity.status} />
              {statusAction(activity)}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
