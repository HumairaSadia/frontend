import { useState, useCallback } from 'react'
import toast from 'react-hot-toast'
import Input from '../../components/Input'
import Button from '../../components/Button'
import { createBooking } from '../../services/api'
import { useBookingContext } from '../../context/BookingContext'
import { validateBookingForm, getTodayISO } from '../../utils/validators'
import { MESSAGES } from '../../utils/constants'

export default function BookingForm({ resource, onSuccess }) {
  const { addBooking } = useBookingContext()
  const [formData, setFormData] = useState({ requested_by: '', booking_date: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }, [])

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault()

      const { isValid, errors: validationErrors } = validateBookingForm(formData)
      if (!isValid) {
        setErrors(validationErrors)
        return
      }

      setSubmitting(true)
      try {
        const payload = {
          resource_id: resource._id || resource.id,
          resource_name: resource.name,
          requested_by: formData.requested_by.trim(),
          booking_date: formData.booking_date,
        }
        const newBooking = await createBooking(payload)
        addBooking(newBooking)
        toast.success(MESSAGES.BOOKING_SUCCESS)
        setFormData({ requested_by: '', booking_date: '' })
        onSuccess?.()
      } catch (err) {
        toast.error(err.message || MESSAGES.BOOKING_ERROR)
      } finally {
        setSubmitting(false)
      }
    },
    [formData, resource, addBooking, onSuccess]
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-5" id="booking-form">
      {/* Resource info */}
      <div className="p-3 rounded-[var(--radius-sm)] bg-[var(--color-primary-light)] border border-[var(--color-primary)]/20">
        <p className="text-sm font-medium text-[var(--color-primary)]">
          Booking: {resource.name}
        </p>
        <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
          {resource.type} · Capacity {resource.capacity}
        </p>
      </div>

      <Input
        label="Requested By"
        name="requested_by"
        placeholder="Enter your full name"
        value={formData.requested_by}
        onChange={handleChange}
        error={errors.requested_by}
        id="booking-requested-by"
        autoFocus
      />

      <Input
        label="Booking Date"
        name="booking_date"
        type="date"
        min={getTodayISO()}
        value={formData.booking_date}
        onChange={handleChange}
        error={errors.booking_date}
        id="booking-date"
      />

      <div className="flex gap-3 pt-2">
        <Button
          type="submit"
          loading={submitting}
          className="flex-1"
          id="booking-submit-btn"
        >
          Confirm Booking
        </Button>
      </div>
    </form>
  )
}
