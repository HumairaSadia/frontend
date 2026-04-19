import { MESSAGES } from './constants'

export function validateBookingForm({ requested_by, booking_date }) {
  const errors = {}

  if (!requested_by || !requested_by.trim()) {
    errors.requested_by = MESSAGES.VALIDATION_REQUIRED
  }

  if (!booking_date) {
    errors.booking_date = MESSAGES.VALIDATION_REQUIRED
  } else {
    const selected = new Date(booking_date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (selected < today) {
      errors.booking_date = MESSAGES.VALIDATION_PAST_DATE
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function getTodayISO() {
  return new Date().toISOString().split('T')[0]
}
