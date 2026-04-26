import { useScrollRevealChildren } from '../hooks/useScrollReveal'
import { documentsData, presentationsData } from '../data/resources'

const scopeStyles = {
  'GROUP':            'bg-accent-blue/10 text-accent-blue border border-accent-blue/20',
  'INDIVIDUAL':       'bg-accent-green/10 text-accent-green border border-accent-green/20',
  'GROUP + INDIVIDUAL': 'bg-purple-500/10 text-purple-300 border border-purple-500/20',
}

function ResourceCard({ item }) {
  const isAvailable = item.href !== 'coming-soon' && item.href !== null

  return (
    <div className="card-border rounded-lg p-5 flex flex-col gap-4 h-full">
      {/* Top row */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="font-mono text-text-dim text-xs">
          {item.submitted ? `SUBMITTED ${item.submitted}` : 'LINK COMING SOON'}
        </span>
        <span className={`font-mono text-xs px-2 py-0.5 rounded ${scopeStyles[item.scope]}`}>
          {item.scope}
        </span>
      </div>

      {/* Divider */}
      <div className="h-px bg-border-dim/40" />

      {/* Title */}
      <div className="flex items-start gap-3 flex-1">
        <svg
          className="flex-shrink-0 mt-0.5 opacity-50"
          width="16"
          height="16"
          fill="none"
          viewBox="0 0 24 24"
          stroke="#00b4ff"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <h4 className="font-sans font-semibold text-white text-sm leading-snug">{item.title}</h4>
      </div>

      {/* Download button */}
      {isAvailable ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline text-xs py-2 px-4 w-full justify-center mt-auto"
          download
        >
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download
        </a>
      ) : (
        <div className="font-mono text-text-dim text-xs text-center py-2 px-4 rounded border border-border-dim/30 bg-surface/30 mt-auto">
          Coming Soon
        </div>
      )}
    </div>
  )
}

function SubSection({ title, items, containerRef }) {
  return (
    <div className="mb-16" ref={containerRef}>
      <h3 className="fade-in-section font-mono text-accent-blue text-xs tracking-widest uppercase mb-6">
        {title}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((item, i) => (
          <div key={item.id} className={`fade-in-section delay-${Math.min((i + 1) * 100, 600)}`}>
            <ResourceCard item={item} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Resources() {
  const docsRef  = useScrollRevealChildren()
  const presRef  = useScrollRevealChildren()

  return (
    <section id="resources" className="py-24 px-6 bg-primary">
      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <p className="section-label mb-4">// 05 — RESOURCES</p>
        <h2 className="font-sans font-bold text-white text-3xl md:text-4xl mb-4">
          Research Resources
        </h2>
        <p className="font-sans text-text-muted text-base max-w-2xl mb-14 leading-relaxed">
          All research documents, reports, and presentations produced throughout the project lifecycle.
          Replace the <code className="text-accent-blue/70 text-xs">#</code> href placeholders with
          your Google Drive links.
        </p>

        <SubSection title="Documents"     items={documentsData}     containerRef={docsRef} />
        <SubSection title="Presentations" items={presentationsData} containerRef={presRef} />
      </div>
    </section>
  )
}
