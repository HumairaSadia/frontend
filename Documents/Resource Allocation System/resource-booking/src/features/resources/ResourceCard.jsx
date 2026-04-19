import { memo, useCallback } from 'react'
import { Desktop, Books, ProjectorScreen, Users } from '@phosphor-icons/react'
import { RESOURCE_TYPE_COLORS } from '../../utils/constants'
import Button from '../../components/Button'
import Card from '../../components/Card'

const typeIcons = {
  'Computer Lab': Desktop,
  'Seminar Library': Books,
  'Projector': ProjectorScreen,
  'Conference Room': Users,
}

function ResourceCard({ resource, onBook }) {
  const { name, type, capacity } = resource
  const Icon = typeIcons[type] || Desktop
  const colors = RESOURCE_TYPE_COLORS[type] || RESOURCE_TYPE_COLORS['Computer Lab']

  const handleBook = useCallback(() => {
    onBook(resource)
  }, [resource, onBook])

  return (
    <Card className="flex flex-col justify-between animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-10 h-10 rounded-[var(--radius-sm)] flex items-center justify-center"
            style={{ background: colors.bg }}
          >
            <Icon size={22} style={{ color: colors.text }} weight="duotone" />
          </div>
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ background: colors.bg, color: colors.text }}
          >
            {type}
          </span>
        </div>

        <h3 className="text-base font-semibold text-[var(--color-text)] mb-1">
          {name}
        </h3>
        <p className="text-sm text-[var(--color-text-secondary)] flex items-center gap-1.5">
          <Users size={14} />
          Capacity: {capacity}
        </p>
      </div>

      {/* Action */}
      <Button
        onClick={handleBook}
        className="w-full mt-5"
        size="md"
        id={`book-btn-${resource._id || resource.id}`}
      >
        Book Now
      </Button>
    </Card>
  )
}

export default memo(ResourceCard)
