import { memo } from 'react'

function Card({ children, className = '', hoverable = true, ...props }) {
  return (
    <div
      className={`glass-card p-6 ${hoverable ? '' : 'hover:transform-none hover:shadow-[var(--shadow-md)] hover:border-[var(--glass-border)]'} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default memo(Card)
