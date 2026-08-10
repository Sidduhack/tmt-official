import React from 'react'
import { cardHover, cardLeave } from '../../utils/animations'

type CardProps = {
  children: React.ReactNode
  variant?: 'default' | 'feature' | 'project' | 'video'
  className?: string
  onClick?: () => void
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className = '',
  onClick,
}) => {
  const baseClasses = 'rounded-xl p-6 transition-all'

  const variantClasses = {
    default: 'bg-surface hover:shadow-md',
    feature: 'bg-surface/80 backdrop-blur-sm border border-white/10 hover:border-primary',
    project: 'bg-surface rounded-xl overflow-hidden hover:shadow-xl',
    video: 'bg-black rounded-lg aspect-video hover:scale-102 transition-transform',
  }

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      onMouseEnter={cardHover}
      onMouseLeave={cardLeave}
    >
      {children}
    </div>
  )
}

export default Card
