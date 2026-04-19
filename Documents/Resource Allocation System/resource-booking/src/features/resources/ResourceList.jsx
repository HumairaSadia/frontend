import { useMemo, useCallback, useState } from 'react'
import ResourceCard from './ResourceCard'
import ResourceSearch from './ResourceSearch'
import { SkeletonCard } from '../../components/Loader'
import { useDebounce } from '../../hooks/useDebounce'
import { SmileySad } from '@phosphor-icons/react'

export default function ResourceList({ resources, loading, error, onBook, onRetry }) {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)

  const filtered = useMemo(() => {
    if (!debouncedSearch) return resources
    const q = debouncedSearch.toLowerCase()
    return resources.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q)
    )
  }, [resources, debouncedSearch])

  const handleBook = useCallback(
    (resource) => {
      onBook(resource)
    },
    [onBook]
  )

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <SmileySad size={48} className="text-[var(--color-text-muted)] mb-4" />
        <p className="text-[var(--color-text-secondary)] mb-4">{error}</p>
        <button
          onClick={onRetry}
          className="text-sm text-[var(--color-primary)] font-medium hover:underline cursor-pointer"
        >
          Try again
        </button>
      </div>
    )
  }

  return (
    <div>
      <ResourceSearch value={search} onChange={setSearch} />

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <SmileySad size={48} className="text-[var(--color-text-muted)] mb-4" />
          <p className="text-[var(--color-text-secondary)]">
            {debouncedSearch ? 'No resources match your search.' : 'No resources available.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-6 stagger-children">
          {filtered.map((resource) => (
            <ResourceCard
              key={resource._id || resource.id}
              resource={resource}
              onBook={handleBook}
            />
          ))}
        </div>
      )}
    </div>
  )
}
