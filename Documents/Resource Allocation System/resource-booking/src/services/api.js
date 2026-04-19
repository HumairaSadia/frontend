import axios from 'axios'
import { API_BASE_URL } from '../utils/constants'
import { MOCK_RESOURCES, MOCK_BOOKINGS } from '../utils/mockData'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
})

// --- In-memory mock store (for demo when backend is offline) ---
let mockBookings = [...MOCK_BOOKINGS]

function isMockMode() {
  return import.meta.env.VITE_MOCK_MODE === 'true'
}

function mockDelay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'An unexpected error occurred'
    return Promise.reject(new Error(message))
  }
)

export async function fetchResources() {
  if (isMockMode()) {
    await mockDelay()
    return MOCK_RESOURCES
  }
  const { data } = await api.get('/api/resources')
  return data
}

export async function fetchBookings() {
  if (isMockMode()) {
    await mockDelay()
    return [...mockBookings]
  }
  const { data } = await api.get('/api/bookings')
  return data
}

export async function createBooking(payload) {
  if (isMockMode()) {
    await mockDelay(600)
    const newBooking = {
      _id: `b-${Date.now()}`,
      requested_by: payload.requested_by,
      resource_name: payload.resource_name,
      booking_date: payload.booking_date,
    }
    mockBookings = [newBooking, ...mockBookings]
    return newBooking
  }
  const { data } = await api.post('/api/bookings', payload)
  return data
}

export async function cancelBooking(id) {
  if (isMockMode()) {
    await mockDelay(400)
    mockBookings = mockBookings.filter((b) => b._id !== id && b.id !== id)
    return { success: true }
  }
  const { data } = await api.delete(`/api/bookings/${id}`)
  return data
}

export default api
