import { memo, useCallback, useState } from 'react'
import toast from 'react-hot-toast'
import { Trash } from '@phosphor-icons/react'
import Button from '../../components/Button'
import { cancelBooking } from '../../services/api'
import { useBookingContext } from '../../context/BookingContext'
import { formatDate } from '../../utils/validators'
import { MESSAGES } from '../../utils/constants'

function BookingRow({ booking }) {
  const { removeBooking, addBooking } = useBookingContext()
  const [cancelling, setCancelling] = useState(false)
  const id = booking._id || booking.id

  const handleCancel = useCallback(async () => {
    // Optimistic update
    removeBooking(id)
    setCancelling(true)

    try {
      await cancelBooking(id)
      toast.success(MESSAGES.BOOKING_CANCELLED)
    } catch (err) {
      // Rollback on failure
      addBooking(booking)
      toast.error(err.message || MESSAGES.CANCEL_ERROR)
    } finally {
      setCancelling(false)
    }
  }, [id, booking, removeBooking, addBooking])

  return (
    <tr className="border-b border-[var(--color-border)] hover:bg-[var(--color-surface-hover)] transition-colors duration-[var(--transition-fast)]">
      <td className="px-4 py-3.5 text-sm font-medium text-[var(--color-text)]">
        {booking.requested_by}
      </td>
      <td className="px-4 py-3.5 text-sm text-[var(--color-text-secondary)]">
        {booking.resource_name || booking.resource?.name || '—'}
      </td>
      <td className="px-4 py-3.5 text-sm text-[var(--color-text-secondary)]">
        {formatDate(booking.booking_date)}
      </td>
      <td className="px-4 py-3.5 text-right">
        <Button
          variant="danger"
          size="sm"
          onClick={handleCancel}
          loading={cancelling}
          id={`cancel-btn-${id}`}
        >
          <Trash size={14} />
          <span className="hidden sm:inline">Cancel</span>
        </Button>
      </td>
    </tr>
  )
}

export default memo(BookingRow)
