import { useBookings } from '../hooks/useBookings'
import BookingTable from '../features/bookings/BookingTable'
import { CalendarCheck } from '@phosphor-icons/react'

export default function BookingsPage() {
  const { bookings, loading, error, refetch } = useBookings()

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <CalendarCheck size={20} weight="fill" className="text-[var(--color-primary)]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            Schedule
          </span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-2">
              All Bookings
            </h1>
            <p className="text-sm text-[var(--color-text-secondary)]">
              View and manage all resource bookings.
            </p>
          </div>
          {bookings.length > 0 && (
            <div className="px-3 py-1.5 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] text-xs font-semibold">
              {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <BookingTable
        bookings={bookings}
        loading={loading}
        error={error}
        onRetry={refetch}
      />
    </div>
  )
}
