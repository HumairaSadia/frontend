import BookingRow from './BookingRow'
import { SkeletonTable } from '../../components/Loader'
import { CalendarBlank, SmileySad } from '@phosphor-icons/react'

export default function BookingTable({ bookings, loading, error, onRetry }) {
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <SmileySad size={48} className="text-[var(--color-text-muted)] mb-4" />
        <p className="text-[var(--color-text-secondary)] mb-4">{error}</p>
        <button
          onClick={onRetry}
          className="text-sm text-[var(--color-primary)] font-medium hover:underline cursor-pointer"
        >
          Try again
        </button>
      </div>
    )
  }

  if (loading) {
    return <SkeletonTable rows={5} />
  }

  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center mb-5">
          <CalendarBlank size={32} className="text-[var(--color-primary)]" />
        </div>
        <h3 className="text-base font-semibold text-[var(--color-text)] mb-1">
          No bookings yet
        </h3>
        <p className="text-sm text-[var(--color-text-secondary)] max-w-xs">
          Head over to the Resources page and book your first resource.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm animate-fade-in">
      <table className="w-full min-w-[500px]">
        <thead>
          <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-hover)]">
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Requested By
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Resource
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Date
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <BookingRow key={booking._id || booking.id} booking={booking} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
