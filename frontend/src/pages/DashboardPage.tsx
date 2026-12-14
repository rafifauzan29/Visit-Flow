import { useState } from 'react'

import {
  Plus,
  X,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  RefreshCw,
} from 'lucide-react'

import DashboardLayout from '../layouts/DashboardLayout'

import ActivitySummary from '../components/ActivitySummary'
import ActivityFilters from '../components/ActivityFilters'
import ActivityTable from '../components/ActivityTable'
import ActivitySkeleton from '../components/ActivitySkeleton'
import AddActivityModal from '../components/AddActivityModal'
import Modal from '../components/Modal'


import { useActivities } from '../hooks/useActivities'
import { activitiesApi } from '../api/activities'
import { getErrorMessage } from '../utils/error'

import type {
  Activity,
  ActivityFilters as Filters,
  VisitStatus,
} from '../types'

export default function DashboardPage() {
  const [filters, setFilters] = useState<Filters>({})

  const [showAddModal, setShowAddModal] = useState(false)

  const [selectedActivity, setSelectedActivity] =
    useState<Activity | null>(null)

  const [updating, setUpdating] = useState(false)

  const [mutationError, setMutationError] =
    useState<string | null>(null)

  const [notice, setNotice] =
    useState<string | null>(null)

  const {
    activities,
    summary,
    isLoading,
    error,
    refresh,
  } = useActivities(filters)

  const hasFilters = Object.values(filters).some(Boolean)

  const nextStatus: VisitStatus =
    selectedActivity?.status === 'VISITED'
      ? 'NOT_VISITED'
      : 'VISITED'

  function handleChangeStatus(activity: Activity) {
    setSelectedActivity(activity)
    setMutationError(null)
  }

  async function confirmStatusChange() {
    if (!selectedActivity || updating) return

    setUpdating(true)
    setMutationError(null)

    try {
      await activitiesApi.update(selectedActivity.id, {
        status: nextStatus,
      })

      setSelectedActivity(null)

      setNotice(
        nextStatus === 'VISITED'
          ? 'Visit marked as visited.'
          : 'Visit marked as not visited.',
      )

      refresh()
    } catch (error) {
      setMutationError(
        getErrorMessage(
          error,
          'Unable to update visit status.',
        ),
      )
    } finally {
      setUpdating(false)
    }
  }

  function handleCreated() {
    setShowAddModal(false)

    setNotice(
      hasFilters
        ? 'Visit created successfully. Current filters still apply.'
        : 'Visit created successfully.',
    )

    refresh()
  }

  return (
    <DashboardLayout>

      {/* Page heading */}
      <div className="mb-7">

        <p className="mb-4 text-xs text-muted">
          Workspace
          <span className="mx-2 text-zinc-300">/</span>
          Activities
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <h1 className="text-[28px] font-semibold tracking-tight">
              Visit activities
            </h1>

            <p className="mt-1.5 text-sm text-muted">
              Plan and track your sales visits.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="vf-button vf-button-primary"
          >
            <Plus size={16} />
            New visit
          </button>

        </div>
      </div>

      {/* Success notification */}
      {notice && (
        <div className="mb-6 flex items-center gap-3 rounded-md border border-green-200 bg-green-50 px-4 py-3">

          <CheckCircle2
            size={18}
            className="shrink-0 text-positive"
          />

          <p
            role="status"
            className="flex-1 text-sm text-green-800"
          >
            {notice}
          </p>

          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setNotice(null)}
            className="rounded p-1 text-green-700 hover:bg-green-100"
          >
            <X size={16} />
          </button>

        </div>
      )}

      {/* Filters */}
      <section
        aria-label="Activity filters"
        className="mb-6 border-b border-line pb-6"
      >
        <ActivityFilters onApply={setFilters} />
      </section>

      {/* Loading, error and content */}
      {isLoading ? (
        <ActivitySkeleton />
      ) : error ? (
        <div
          role="alert"
          className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-line bg-white px-6 py-10 text-center"
        >
          <AlertCircle
            size={25}
            className="text-muted"
          />

          <h2 className="mt-4 text-sm font-semibold">
            Unable to load activities
          </h2>

          <p className="mt-2 max-w-sm text-sm text-muted">
            {error}
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={refresh}
              className="vf-button"
            >
              <RefreshCw size={15} />
              Try again
            </button>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="vf-button"
            >
              Reload session
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-7">

          {summary && (
            <ActivitySummary summary={summary} />
          )}

          <section aria-label="Visit activities">

            <div className="mb-3 flex items-center justify-between gap-3">

              <h2 className="text-sm font-semibold">
                {hasFilters
                  ? 'Filtered activities'
                  : 'All activities'}
              </h2>

              <p className="text-xs text-muted">
                {activities.length} results
              </p>

            </div>

            <ActivityTable
              activities={activities}
              hasFilters={hasFilters}
              onChangeStatus={handleChangeStatus}
            />

          </section>

        </div>
      )}

      {/* Create visit */}
      {showAddModal && (
        <AddActivityModal
          onClose={() => setShowAddModal(false)}
          onCreated={handleCreated}
        />
      )}

      {/* Change status confirmation */}
      {selectedActivity && (
        <Modal
          title="Change visit status"
          description={`Update the visit status for ${selectedActivity.entity.name}.`}
          busy={updating}
          onClose={() => setSelectedActivity(null)}
        >
          <div className="space-y-4 px-6 py-5">

            {mutationError && (
              <p
                role="alert"
                className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-negative"
              >
                {mutationError}
              </p>
            )}

            <div className="grid grid-cols-2 divide-x divide-line rounded-md border border-line">

              <div className="p-4">
                <p className="text-xs text-muted">
                  Current status
                </p>

                <p className="mt-2 text-sm font-medium">
                  {selectedActivity.status === 'VISITED'
                    ? 'Visited'
                    : 'Not visited'}
                </p>
              </div>

              <div className="p-4">
                <p className="text-xs text-muted">
                  New status
                </p>

                <p
                  className={`mt-2 text-sm font-medium ${
                    nextStatus === 'VISITED'
                      ? 'text-positive'
                      : 'text-pending'
                  }`}
                >
                  {nextStatus === 'VISITED'
                    ? 'Visited'
                    : 'Not visited'}
                </p>
              </div>

            </div>

            <p className="text-xs leading-relaxed text-muted">
              You can change the status again at any time.
            </p>

          </div>

          <footer className="flex justify-end gap-2 border-t border-line px-6 py-4">

            <button
              type="button"
              disabled={updating}
              onClick={() => setSelectedActivity(null)}
              className="vf-button"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={updating}
              onClick={confirmStatusChange}
              className="vf-button vf-button-primary"
            >
              {updating && (
                <LoaderCircle
                  size={15}
                  className="animate-spin"
                />
              )}

              {updating ? 'Updating...' : 'Confirm change'}
            </button>

          </footer>
        </Modal>
      )}

    </DashboardLayout>
  )
}