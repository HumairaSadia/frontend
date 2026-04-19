import { Link } from 'react-router-dom'
import { MapPinLine } from '@phosphor-icons/react'
import Button from '../components/Button'
import { ROUTES } from '../utils/constants'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
      <div className="w-20 h-20 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center mb-6">
        <MapPinLine size={40} className="text-[var(--color-primary)]" />
      </div>
      <h1 className="text-5xl font-extrabold text-[var(--color-text)] mb-3">404</h1>
      <p className="text-lg text-[var(--color-text-secondary)] mb-8 max-w-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to={ROUTES.DASHBOARD}>
        <Button variant="primary" size="lg">
          Back to Dashboard
        </Button>
      </Link>
    </div>
  )
}
