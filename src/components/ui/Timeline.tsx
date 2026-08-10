import React from 'react'

type TimelineItem = {
  year: string
  title: string
  description: string
}

type TimelineProps = {
  items: TimelineItem[]
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="relative py-12">
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-white/20"></div>
      <div className="space-y-8">
        {items.map((item, index) => (
          <div
            key={index}
            className="relative timeline-item opacity-0 translate-y-10"
            data-animate="fade-up"
            data-delay={`${index * 0.1}s`}
          >
            <div className="absolute -left-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
              {item.year}
            </div>
            <div className="ml-12">
              <h4 className="font-semibold mb-1">{item.title}</h4>
              <p className="text-text-muted text-sm">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Timeline
