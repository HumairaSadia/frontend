import { memo, forwardRef } from 'react'

const Input = forwardRef(function Input(
  { label, error, id, className = '', ...props },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-[var(--color-text-secondary)]"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        className={`
          w-full px-4 py-2.5 rounded-[var(--radius-sm)]
          bg-[var(--color-surface)] border
          text-[var(--color-text)] text-sm
          placeholder:text-[var(--color-text-muted)]
          transition-all duration-[var(--transition-fast)]
          outline-none
          ${
            error
              ? 'border-[var(--color-danger)] focus:ring-2 focus:ring-[var(--color-danger-light)]'
              : 'border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary-light)]'
          }
          ${className}
        `}
        {...props}
      />
      {error && (
        <span className="text-xs text-[var(--color-danger)] animate-fade-in">
          {error}
        </span>
      )}
    </div>
  )
})

export default memo(Input)
