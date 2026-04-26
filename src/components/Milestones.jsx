import { useScrollReveal } from '../hooks/useScrollReveal'
import { milestonesData } from '../data/milestones'

const statusStyles = {
  Completed:   'bg-green-500/15 text-green-400 border border-green-500/35',
  'In Progress': 'bg-blue-500/15 text-accent-blue border border-accent-blue/35',
  Upcoming:    'bg-gray-700/30 text-text-muted border border-gray-600/30',
}

const barColors = {
  Completed:   '#00ff88',
  'In Progress': '#00b4ff',
  Upcoming:    '#4a5568',
}

function MilestoneItem({ item, index, animated }) {
  const isLeft = index % 2 === 0
  const barWidth = animated ? `${(item.marks / 20) * 100}%` : '0%'

  return (
    <div className={`relative flex items-start gap-6 mb-14 md:mb-0 ${
      isLeft ? 'md:flex-row-reverse md:pr-[calc(50%+2rem)]' : 'md:pl-[calc(50%+2rem)]'
    } pl-12 md:pl-0`}>

      {/* Timeline dot */}
      <div
        className="absolute left-4 md:left-1/2 top-2 w-3 h-3 rounded-full border-2 flex-shrink-0 z-10
          md:-translate-x-1/2"
        style={{
          background: item.status === 'Upcoming' ? '#1e2d40' : barColors[item.status],
          borderColor: barColors[item.status],
          boxShadow: item.status !== 'Upcoming' ? `0 0 8px ${barColors[item.status]}60` : 'none',
        }}
      />

      {/* Card */}
      <div
        className="card-border rounded-lg p-5 w-full md:max-w-sm"
        style={{
          transitionDelay: `${index * 80}ms`,
        }}
      >
        <div className="flex items-center gap-3 flex-wrap mb-3">
          <span className="font-mono text-text-dim text-xs">{item.date}</span>
          <span className={`font-mono text-xs px-2 py-0.5 rounded-full ${statusStyles[item.status]}`}>
            {item.status}
          </span>
        </div>

        <h4 className="font-sans font-semibold text-white text-sm mb-4">{item.title}</h4>

        {/* Marks / progress bar */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-1 rounded-full bg-surface overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: barWidth, background: barColors[item.status] }}
            />
          </div>
          <span className="font-mono text-xs text-text-muted flex-shrink-0">{item.marks}%</span>
        </div>
      </div>
    </div>
  )
}

export default function Milestones() {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.1 })

  return (
    <section id="milestones" className="py-24 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <p className="section-label mb-4">// 04 — MILESTONES</p>
        <h2 className="font-sans font-bold text-white text-3xl md:text-4xl mb-4">
          Project Milestones
        </h2>
        <p className="font-sans text-text-muted text-base max-w-2xl mb-16 leading-relaxed">
          Key deliverables and assessment milestones for the B.Sc. research project, April 2026.
        </p>

        {/* Timeline */}
        <div className="relative" ref={sectionRef}>
          {/* Vertical center line */}
          <div className="timeline-line" aria-hidden="true" />

          {/* Items */}
          <div className="relative md:py-4">
            {milestonesData.map((item, index) => (
              <MilestoneItem
                key={item.id}
                item={item}
                index={index}
                animated={isVisible}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
