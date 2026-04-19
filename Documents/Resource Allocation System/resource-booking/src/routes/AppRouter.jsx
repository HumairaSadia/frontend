import { Routes, Route } from 'react-router-dom'
import { ROUTES } from '../utils/constants'
import DashboardPage from '../pages/DashboardPage'
import BookingsPage from '../pages/BookingsPage'
import NotFoundPage from '../pages/NotFoundPage'

export default function AppRouter() {
  return (
    <Routes>
      <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
      <Route path={ROUTES.BOOKINGS} element={<BookingsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
