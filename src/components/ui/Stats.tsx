import React, { useEffect, useRef } from 'react'
import { animateCounter } from '../../utils/gsap'

type StatProps = {
  value: number
  label: string
  icon?: React.ReactNode
}

const Stat: React.FC<StatProps> = ({ value, label, icon }) => {
  const statRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (statRef.current) {
      animateCounter(statRef.current, value)
    }
  }, [value])

  return (
    <div className="stat-card bg-surface rounded-xl p-6 text-center">
      <div
        ref={statRef}
        className="text-4xl font-bold mb-2"
      >
        0
      </div>
      {icon && <div className="text-primary mb-3">{icon}</div>}
      <p className="text-text-muted">{label}</p>
    </div>
  )
}

export default Stat
