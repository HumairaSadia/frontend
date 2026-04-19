import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { BookingProvider } from './context/BookingContext'
import ErrorBoundary from './components/ErrorBoundary'
import Navbar from './components/Navbar'
import ToastProvider from './components/Toast'
import AppRouter from './routes/AppRouter'

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <BookingProvider>
          <ErrorBoundary>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <AppRouter />
              </main>
              <footer className="w-full border-t border-[var(--color-border)] py-4">
                <p className="text-center text-xs text-[var(--color-text-muted)]">
                  © {new Date().getFullYear()} Jahangirnagar University — Resource Booking System
                </p>
              </footer>
            </div>
            <ToastProvider />
          </ErrorBoundary>
        </BookingProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
