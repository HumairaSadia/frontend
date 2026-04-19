export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

export const RESOURCE_TYPES = {
  COMPUTER_LAB: 'Computer Lab',
  SEMINAR_LIBRARY: 'Seminar Library',
  PROJECTOR: 'Projector',
  CONFERENCE_ROOM: 'Conference Room',
}

export const RESOURCE_TYPE_COLORS = {
  'Computer Lab': { bg: 'rgba(99,102,241,0.12)', text: '#6366f1' },
  'Seminar Library': { bg: 'rgba(16,185,129,0.12)', text: '#10b981' },
  'Projector': { bg: 'rgba(245,158,11,0.12)', text: '#f59e0b' },
  'Conference Room': { bg: 'rgba(236,72,153,0.12)', text: '#ec4899' },
}

export const ROUTES = {
  DASHBOARD: '/',
  BOOKINGS: '/bookings',
}

export const MESSAGES = {
  BOOKING_SUCCESS: 'Booking created successfully!',
  BOOKING_CANCELLED: 'Booking cancelled.',
  BOOKING_ERROR: 'Failed to create booking. Please try again.',
  CANCEL_ERROR: 'Failed to cancel booking. Please try again.',
  FETCH_ERROR: 'Failed to load data. Please try again.',
  VALIDATION_REQUIRED: 'This field is required.',
  VALIDATION_PAST_DATE: 'Cannot book a date in the past.',
}
