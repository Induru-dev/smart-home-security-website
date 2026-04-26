import { useState } from 'react'
import { useScrollRevealChildren } from '../hooks/useScrollReveal'
import { supervisorsData, membersData } from '../data/team'

function getInitials(name) {
  return name
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

function LinkedInIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function PersonCard({ person, large = false }) {
  const [imgErr, setImgErr] = useState(false)

  return (
    <div className="card-border rounded-xl p-6 flex flex-col items-center text-center gap-3">
      {/* Photo */}
      <div className={`${large ? 'w-28 h-28' : 'w-20 h-20'} rounded-full overflow-hidden flex-shrink-0 border-2 border-accent-blue/40 shadow-accent`}>
        {!imgErr ? (
          <img
            src={person.photo}
            alt={person.name}
            className="w-full h-full object-cover"
            onError={() => setImgErr(true)}
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center font-bold text-white"
            style={{
              background: 'linear-gradient(135deg, rgba(0,180,255,0.25), rgba(0,255,136,0.15))',
              fontSize: large ? '1.4rem' : '1.1rem',
            }}
          >
            {getInitials(person.name)}
          </div>
        )}
      </div>

      {/* Name */}
      <div>
        <h4 className={`font-sans font-semibold text-white ${large ? 'text-base' : 'text-sm'} leading-tight mb-1`}>
          {person.name}
        </h4>

        {/* Student ID (members only) */}
        {person.studentId && (
          <p className="font-mono text-text-dim text-xs mb-1">{person.studentId}</p>
        )}

        {/* Role */}
        <p className="font-mono text-accent-green text-xs leading-snug mb-2">{person.role}</p>

        {/* Title (supervisors) */}
        {person.title && (
          <p className="font-sans text-text-muted text-xs mb-1">{person.title}</p>
        )}

        {/* Institution badge */}
        {person.institution && (
          <span className="inline-block font-mono text-xs text-text-dim border border-border-dim/50 rounded px-2 py-0.5 mb-3">
            {person.institution}
          </span>
        )}
      </div>

      {/* Social links */}
      <div className="flex items-center gap-3 mt-auto">
        {person.linkedin && (
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-sans text-xs text-text-muted hover:text-accent-blue transition-colors duration-200 no-underline"
            aria-label={`${person.name} LinkedIn`}
          >
            <LinkedInIcon />
            LinkedIn
          </a>
        )}
        {person.email && (
          <a
            href={`mailto:${person.email}`}
            className="flex items-center gap-1.5 font-sans text-xs text-text-muted hover:text-accent-green transition-colors duration-200 no-underline"
            aria-label={`Email ${person.name}`}
          >
            <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email
          </a>
        )}
      </div>
    </div>
  )
}

export default function Team() {
  const supRef    = useScrollRevealChildren()
  const memberRef = useScrollRevealChildren()

  return (
    <section id="team" className="py-24 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <p className="section-label mb-4">// 06 — TEAM</p>
        <h2 className="font-sans font-bold text-white text-3xl md:text-4xl mb-4">
          Meet the Team
        </h2>
        <p className="font-sans text-text-muted text-base max-w-2xl mb-16 leading-relaxed">
          The supervisory panel and research group behind the smart home security controller project.
        </p>

        {/* Supervisors */}
        <div ref={supRef} className="mb-16">
          <h3 className="fade-in-section font-mono text-accent-blue text-xs tracking-widest uppercase mb-8">
            Supervisory Panel
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {supervisorsData.map((sup, i) => (
              <div key={sup.id} className={`fade-in-section delay-${(i + 1) * 100}`}>
                <PersonCard person={sup} large />
              </div>
            ))}
          </div>
        </div>

        {/* Research group */}
        <div ref={memberRef}>
          <h3 className="fade-in-section font-mono text-accent-blue text-xs tracking-widest uppercase mb-8">
            Research Group
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {membersData.map((member, i) => (
              <div key={member.id} className={`fade-in-section delay-${(i + 1) * 100}`}>
                <PersonCard person={member} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
