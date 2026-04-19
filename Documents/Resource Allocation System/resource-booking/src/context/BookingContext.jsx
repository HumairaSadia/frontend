import { createContext, useContext, useReducer, useCallback } from 'react'

const BookingContext = createContext(null)

const ActionTypes = {
  SET: 'SET_BOOKINGS',
  ADD: 'ADD_BOOKING',
  REMOVE: 'REMOVE_BOOKING',
}

function bookingReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET:
      return action.payload
    case ActionTypes.ADD:
      return [action.payload, ...state]
    case ActionTypes.REMOVE:
      return state.filter((b) => b._id !== action.payload && b.id !== action.payload)
    default:
      return state
  }
}

export function BookingProvider({ children }) {
  const [bookings, dispatch] = useReducer(bookingReducer, [])

  const setBookings = useCallback((data) => {
    dispatch({ type: ActionTypes.SET, payload: data })
  }, [])

  const addBooking = useCallback((booking) => {
    dispatch({ type: ActionTypes.ADD, payload: booking })
  }, [])

  const removeBooking = useCallback((id) => {
    dispatch({ type: ActionTypes.REMOVE, payload: id })
  }, [])

  return (
    <BookingContext.Provider value={{ bookings, setBookings, addBooking, removeBooking }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBookingContext() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBookingContext must be used within a BookingProvider')
  }
  return context
}
