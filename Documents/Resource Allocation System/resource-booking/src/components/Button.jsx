import { memo } from 'react'
import { SpinnerGap } from '@phosphor-icons/react'

const variants = {
  primary:
    'bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white shadow-md hover:shadow-lg',
  danger:
    'bg-[var(--color-danger)] hover:bg-[var(--color-danger-hover)] text-white shadow-md hover:shadow-lg',
  ghost:
    'bg-transparent hover:bg-[var(--color-primary-light)] text-[var(--color-primary)] border border-[var(--color-border)]',
  secondary:
    'bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text)] border border-[var(--color-border)]',
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 font-semibold
        rounded-[var(--radius-sm)] cursor-pointer
        transition-all duration-[var(--transition-fast)]
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        active:scale-[0.97]
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <SpinnerGap className="animate-spin" size={16} />}
      {children}
    </button>
  )
}

export default memo(Button)
