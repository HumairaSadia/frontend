import { useState, useEffect, useCallback } from 'react'
import { fetchBookings } from '../services/api'
import { useBookingContext } from '../context/BookingContext'

export function useBookings() {
  const { bookings, setBookings } = useBookingContext()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchBookings()
      setBookings(Array.isArray(data) ? data : data.bookings || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [setBookings])

  useEffect(() => {
    load()
  }, [load])

  return { bookings, loading, error, refetch: load }
}
