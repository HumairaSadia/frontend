import { memo, useCallback } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { ROUTES } from '../utils/constants'
import {
  House,
  CalendarCheck,
  Sun,
  Moon,
  GraduationCap,
} from '@phosphor-icons/react'

const navLinks = [
  { to: ROUTES.DASHBOARD, label: 'Resources', icon: House },
  { to: ROUTES.BOOKINGS, label: 'Bookings', icon: CalendarCheck },
]

function Navbar() {
  const { theme, toggleTheme } = useTheme()

  const linkClasses = useCallback(
    ({ isActive }) =>
      `flex items-center gap-2 px-4 py-2 rounded-[var(--radius-sm)] text-sm font-medium transition-all duration-[var(--transition-fast)] ${
        isActive
          ? 'bg-[var(--color-primary)] text-white shadow-md'
          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-hover)]'
      }`,
    []
  )

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-gradient-to-br from-[var(--color-primary)] to-purple-500 flex items-center justify-center shadow-md">
              <GraduationCap size={20} weight="bold" className="text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-bold text-[var(--color-text)] leading-tight">
                JU Resources
              </h1>
              <p className="text-[10px] text-[var(--color-text-muted)] leading-tight">
                Booking Dashboard
              </p>
            </div>
          </div>

          {/* Center Nav */}
          <div className="flex items-center gap-1 bg-[var(--color-bg)] p-1 rounded-[var(--radius-md)]">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={linkClasses} end={to === '/'}>
                <Icon size={18} />
                <span className="hidden sm:inline">{label}</span>
              </NavLink>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-[var(--radius-sm)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-hover)] transition-colors duration-[var(--transition-fast)] cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default memo(Navbar)
