import { useScrollRevealChildren } from '../hooks/useScrollReveal'

const objectives = [
  {
    num: '01',
    title: 'Intrusion Detection via Behavioral Fingerprinting',
    desc: 'Detect network intrusions using unsupervised behavioral fingerprinting without labeled attack data.',
  },
  {
    num: '02',
    title: 'DNS-Layer Malicious Domain Blocking',
    desc: 'Block malicious domains at the DNS layer before connections are established.',
  },
  {
    num: '03',
    title: 'Application Classification & Process Isolation',
    desc: 'Classify running applications and automatically isolate malicious processes.',
  },
  {
    num: '04',
    title: 'Plain-Language Security Notifications',
    desc: 'Summarize security logs into plain English notifications for non-technical homeowners.',
  },
]

const gaps = [
  {
    title: 'No Edge-Deployable Unified Solution',
    desc: 'Existing tools require cloud connectivity or enterprise infrastructure, unsuitable for residential use.',
    icon: '⬡',
  },
  {
    title: 'Encrypted Traffic Blindspot',
    desc: 'Signature-based systems cannot inspect encrypted flows; ML on statistical features overcomes this limitation.',
    icon: '⬡',
  },
  {
    title: 'Accessibility Gap',
    desc: 'Raw security logs are unreadable by homeowners; no existing residential system translates events to plain language.',
    icon: '⬡',
  },
]

export default function About() {
  const containerRef = useScrollRevealChildren()

  return (
    <section id="about" className="py-24 px-6 bg-primary">
      <div className="max-w-7xl mx-auto" ref={containerRef}>
        {/* Section label */}
        <div className="fade-in-section mb-4">
          <p className="section-label">// 01 — ABOUT THE RESEARCH</p>
        </div>

        <h2 className="fade-in-section delay-100 font-sans font-bold text-white text-3xl md:text-4xl mb-4">
          The Research
        </h2>
        <p className="fade-in-section delay-200 font-sans text-text-muted text-base max-w-2xl mb-16 leading-relaxed">
          SLIIT — Department of Computer Systems Engineering &nbsp;|&nbsp; B.Sc. (Hons) in Information Technology, April 2026
        </p>

        {/* Problem / Solution */}
        <div className="fade-in-section delay-200 grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Problem */}
          <div className="card-border p-8 rounded-lg">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block w-2 h-2 rounded-full bg-red-400" />
              <h3 className="font-mono text-xs text-red-400 tracking-widest uppercase">The Problem</h3>
            </div>
            <p className="font-sans text-text-muted leading-relaxed text-sm">
              Smart homes now include smartphones, laptops, smart TVs, IP cameras, and IoT devices sharing one network.
              Cyberattacks reached <span className="text-white font-semibold">1,876 per week per organization</span> in
              Q3 2024 — a <span className="text-red-400 font-semibold">75% increase year-on-year</span>. Traditional
              signature-based firewalls and static IDS fail against encrypted traffic, unknown zero-day attacks, and
              polymorphic malware. Enterprise-grade monitoring tools are too complex and cloud-dependent for home use.
            </p>
          </div>

          {/* Solution */}
          <div className="card-border p-8 rounded-lg" style={{ borderColor: 'rgba(0,255,136,0.2)' }}>
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block w-2 h-2 rounded-full bg-accent-green" />
              <h3 className="font-mono text-xs text-accent-green tracking-widest uppercase">Our Solution</h3>
            </div>
            <p className="font-sans text-text-muted leading-relaxed text-sm">
              A centralized, <span className="text-white font-semibold">privacy-preserving, edge-deployable</span> smart
              home security controller running entirely on Raspberry Pi hardware. It integrates{' '}
              <span className="text-accent-green font-semibold">4 ML-driven components</span>: behavioral anomaly
              detection, DNS-layer domain classification, application-aware self-hardening, and LLM-based plain-language
              log summarization for non-technical homeowners.
            </p>
          </div>
        </div>

        {/* Research Objectives */}
        <div className="mb-20">
          <h3 className="fade-in-section font-sans font-semibold text-white text-xl mb-8">
            Research Objectives
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {objectives.map((obj, i) => (
              <div
                key={obj.num}
                className={`fade-in-section delay-${(i + 1) * 100} card-border p-6 rounded-lg flex gap-5`}
              >
                <div className="flex-shrink-0">
                  <span className="font-mono text-2xl font-bold text-accent-blue/30">{obj.num}</span>
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-sm mb-2">{obj.title}</h4>
                  <p className="font-sans text-text-muted text-sm leading-relaxed">{obj.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Research Gaps */}
        <div>
          <h3 className="fade-in-section font-sans font-semibold text-white text-xl mb-8">
            Research Gaps
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {gaps.map((gap, i) => (
              <div
                key={gap.title}
                className={`fade-in-section delay-${(i + 1) * 100} rounded-lg p-6 bg-secondary`}
                style={{ borderTop: '2px solid rgba(0,180,255,0.4)' }}
              >
                <h4 className="font-sans font-semibold text-white text-sm mb-3">{gap.title}</h4>
                <p className="font-sans text-text-muted text-sm leading-relaxed">{gap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
