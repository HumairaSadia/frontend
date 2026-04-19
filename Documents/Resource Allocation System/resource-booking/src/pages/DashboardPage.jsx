import { useState, useCallback } from 'react'
import { useResources } from '../hooks/useResources'
import ResourceList from '../features/resources/ResourceList'
import BookingForm from '../features/bookings/BookingForm'
import Modal from '../components/Modal'
import { Sparkle } from '@phosphor-icons/react'

export default function DashboardPage() {
  const { resources, loading, error, refetch } = useResources()
  const [selectedResource, setSelectedResource] = useState(null)

  const handleBook = useCallback((resource) => {
    setSelectedResource(resource)
  }, [])

  const handleCloseModal = useCallback(() => {
    setSelectedResource(null)
  }, [])

  return (
    <div className="animate-fade-in">
      {/* Hero Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Sparkle size={20} weight="fill" className="text-[var(--color-primary)]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            Dashboard
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-2">
          Available Resources
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] max-w-lg">
          Browse and book university resources — computer labs, seminar libraries, projectors and more.
        </p>
      </div>

      {/* Resource Grid */}
      <ResourceList
        resources={resources}
        loading={loading}
        error={error}
        onBook={handleBook}
        onRetry={refetch}
      />

      {/* Booking Modal */}
      <Modal
        isOpen={!!selectedResource}
        onClose={handleCloseModal}
        title="New Booking"
      >
        {selectedResource && (
          <BookingForm
            resource={selectedResource}
            onSuccess={handleCloseModal}
          />
        )}
      </Modal>
    </div>
  )
}
