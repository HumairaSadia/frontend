import { Component } from 'react'
import { ArrowClockwise, WarningCircle } from '@phosphor-icons/react'
import Button from './Button'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[var(--color-danger-light)] flex items-center justify-center mb-6">
            <WarningCircle size={32} className="text-[var(--color-danger)]" />
          </div>
          <h2 className="text-xl font-semibold text-[var(--color-text)] mb-2">
            Something went wrong
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)] mb-6 max-w-md">
            An unexpected error occurred. Please try refreshing the page.
          </p>
          <Button onClick={this.handleReset} variant="ghost">
            <ArrowClockwise size={16} />
            Try Again
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}
