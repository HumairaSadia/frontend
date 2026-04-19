import { memo } from 'react'
import { MagnifyingGlass } from '@phosphor-icons/react'

function ResourceSearch({ value, onChange }) {
  return (
    <div className="relative max-w-md">
      <MagnifyingGlass
        size={18}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search resources by name or type..."
        className="
          w-full pl-10 pr-4 py-2.5 rounded-[var(--radius-md)]
          bg-[var(--color-surface)] border border-[var(--color-border)]
          text-sm text-[var(--color-text)]
          placeholder:text-[var(--color-text-muted)]
          outline-none
          focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary-light)]
          transition-all duration-[var(--transition-fast)]
        "
        id="resource-search"
      />
    </div>
  )
}

export default memo(ResourceSearch)
