import { useState, useEffect } from 'react'

/* ── Terminal messages ── */
const MESSAGES = [
  { text: '> INITIALIZING NETWORK MONITOR v2.1...',        type: 'info'    },
  { text: '> SCANNING 192.168.1.0/24  [████████░░]  83%',  type: 'scan'    },
  { text: '> ANOMALY DETECTED — PORT SCAN FROM 10.0.0.43', type: 'threat'  },
  { text: '> ISOLATION FOREST: SCORE 0.847  [FLAGGED]',    type: 'threat'  },
  { text: '> DNS QUERY BLOCKED — malware-c2[.]ru',         type: 'block'   },
  { text: '> BEHAVIORAL MISMATCH — DEVICE: IP_CAM_02',     type: 'threat'  },
  { text: '> PROCESS ISOLATED — PID 4821  [SIGSTOP]',      type: 'block'   },
  { text: '> DEEP AUTOENCODER ROC-AUC 0.9905 — NOMINAL',   type: 'ok'      },
  { text: '> LLM: "3 intrusion attempts blocked in 5 min"', type: 'ok'     },
  { text: '> ZERO-DAY PATTERN BLOCKED — UNSW-NB15 MATCH',  type: 'block'   },
  { text: '> SCANNING 10.0.0.0/8  [██████████]  100%',     type: 'scan'    },
  { text: '> ALL COMPONENTS ACTIVE — RASPBERRY PI 5',      type: 'ok'      },
]

const MSG_COLORS = {
  threat: '#ff6b6b',
  block:  '#ffa502',
  scan:   '#00b4ff',
  ok:     '#00ff88',
  info:   '#8892a4',
}

/* ── Static background particles ── */
const particles = [
  { left: '7%',  top: '22%', size: 2,   delay: '0s',   dur: '14s', color: '#00b4ff' },
  { left: '91%', top: '58%', size: 1.5, delay: '1.6s', dur: '12s', color: '#00b4ff' },
  { left: '14%', top: '72%', size: 1,   delay: '3.1s', dur: '11s', color: '#00ff88' },
  { left: '76%', top: '18%', size: 2,   delay: '0.7s', dur: '17s', color: '#00b4ff' },
  { left: '44%', top: '82%', size: 1.5, delay: '2.4s', dur: '13s', color: '#00ff88' },
  { left: '61%', top: '9%',  size: 1,   delay: '4.2s', dur: '10s', color: '#00b4ff' },
  { left: '27%', top: '43%', size: 1.5, delay: '1.1s', dur: '16s', color: '#00ff88' },
  { left: '87%', top: '78%', size: 1,   delay: '3.8s', dur: '9s',  color: '#00b4ff' },
  { left: '4%',  top: '52%', size: 2,   delay: '0.4s', dur: '19s', color: '#00b4ff' },
  { left: '69%', top: '38%', size: 1,   delay: '2.9s', dur: '12s', color: '#00ff88' },
  { left: '33%', top: '14%', size: 1.5, delay: '1.9s', dur: '15s', color: '#00b4ff' },
  { left: '54%', top: '63%', size: 1,   delay: '4.7s', dur: '10s', color: '#00ff88' },
  { left: '19%', top: '87%', size: 2,   delay: '0.2s', dur: '17s', color: '#00b4ff' },
  { left: '81%', top: '33%', size: 1,   delay: '3.3s', dur: '14s', color: '#00ff88' },
  { left: '47%', top: '4%',  size: 1.5, delay: '1s',   dur: '11s', color: '#00b4ff' },
  { left: '22%', top: '31%', size: 1,   delay: '5.1s', dur: '13s', color: '#00ff88' },
  { left: '95%', top: '44%', size: 2,   delay: '2s',   dur: '16s', color: '#00b4ff' },
  { left: '38%', top: '95%', size: 1,   delay: '3.6s', dur: '10s', color: '#00ff88' },
]

/* ── Stat chips ── */
const stats = [
  { value: '1,876',  label: 'ATTACKS / WEEK',   color: '#ff6b6b' },
  { value: '96.26%', label: 'DETECTION ACC.',   color: '#00ff88' },
  { value: '0',      label: 'CLOUD DEPS.',       color: '#00ff88' },
  { value: '<50ms',  label: 'RESPONSE TIME',    color: '#00b4ff' },
]

/* ── Live terminal component ── */
function CyberTerminal() {
  const [msgIdx,    setMsgIdx]    = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [charIdx,   setCharIdx]   = useState(0)
  const [log,       setLog]       = useState([])

  useEffect(() => {
    const msg = MESSAGES[msgIdx].text
    if (charIdx < msg.length) {
      const t = setTimeout(() => {
        setDisplayed(msg.slice(0, charIdx + 1))
        setCharIdx(c => c + 1)
      }, 28)
      return () => clearTimeout(t)
    } else {
      // Pause after full message, then advance
      const t = setTimeout(() => {
        setLog(prev => [...prev.slice(-3), MESSAGES[msgIdx]])
        setMsgIdx(i => (i + 1) % MESSAGES.length)
        setDisplayed('')
        setCharIdx(0)
      }, 1600)
      return () => clearTimeout(t)
    }
  }, [charIdx, msgIdx])

  const activeMsg  = MESSAGES[msgIdx]
  const activeColor = MSG_COLORS[activeMsg.type]

  return (
    <div className="cyber-terminal">
      {/* Header bar */}
      <div className="terminal-header">
        <span className="terminal-header-title">
          ⬡ SECUREHOME NETWORK MONITOR — LIVE
        </span>
        <div className="terminal-dots">
          <span style={{ background: '#ff5f57' }} />
          <span style={{ background: '#febc2e' }} />
          <span style={{ background: '#28c840' }} />
        </div>
      </div>

      {/* Body */}
      <div className="terminal-body">
        {/* Past log lines */}
        {log.map((entry, i) => (
          <div
            key={i}
            className="terminal-log-line"
            style={{ color: MSG_COLORS[entry.type] }}
          >
            {entry.text}
          </div>
        ))}

        {/* Active typewriter line */}
        <div
          className="terminal-active-line"
          style={{ color: activeColor }}
        >
          <span>{displayed}</span>
          <span
            className="terminal-cursor-block"
            style={{ background: activeColor }}
          />
        </div>
      </div>
    </div>
  )
}

/* ── Hero section ── */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary"
      style={{ scrollMarginTop: '0px' }}
    >
      {/* ── Background Layers ── */}

      {/* Circuit grid */}
      <div className="hero-circuit" aria-hidden="true" />

      {/* Pulse rings */}
      {[0, 1.8, 3.6].map((delay, i) => (
        <div
          key={i}
          className="hero-pulse-ring"
          style={{ animationDelay: `${delay}s` }}
          aria-hidden="true"
        />
      ))}

      {/* Center radial bloom */}
      <div className="hero-glow" aria-hidden="true" />

      {/* Sweeping scan line */}
      <div className="hero-scanline" aria-hidden="true" />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          className="hero-particle"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            animationDelay: p.delay,
            animationDuration: p.dur,
          }}
          aria-hidden="true"
        />
      ))}

      {/* Vignette */}
      <div className="hero-vignette" aria-hidden="true" />

      {/* Corner brackets */}
      <div className="corner-bracket cb-tl" aria-hidden="true" />
      <div className="corner-bracket cb-tr" style={{ animationDelay: '0.8s' }} aria-hidden="true" />
      <div className="corner-bracket cb-bl" style={{ animationDelay: '1.6s' }} aria-hidden="true" />
      <div className="corner-bracket cb-br" style={{ animationDelay: '2.4s' }} aria-hidden="true" />

      {/* ── Hero Content ── */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6 py-20">

        {/* Research ID badge */}
        <div
          className="hero-animate inline-flex items-center gap-3 mb-6"
          style={{ animationDelay: '0ms' }}
        >
          <span className="h-px w-10 bg-accent-blue/40" />
          <span
            className="font-mono text-accent-blue text-xs tracking-widest uppercase"
            style={{ textShadow: '0 0 12px rgba(0,180,255,0.6)' }}
          >
            RP-25-26J-004
          </span>
          <span className="h-px w-10 bg-accent-blue/40" />
        </div>

        {/* Main title */}
        <h1
          className="hero-animate font-sans font-bold text-white leading-tight mb-5"
          style={{
            animationDelay: '140ms',
            fontSize: 'clamp(1.8rem, 4.5vw, 3.6rem)',
            textShadow: '0 2px 40px rgba(0,0,0,0.5)',
          }}
        >
          A Centralized Smart Home{' '}
          <span className="gradient-text">Network Security Controller</span>
          <br />
          <span className="text-white/88">with Machine Learning-Based Detection</span>
          <br />
          <span className="text-white/88">and Automated Response</span>
        </h1>

        {/* Tagline */}
        <p
          className="hero-animate hero-cursor font-sans text-text-muted text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ animationDelay: '280ms' }}
        >
          Intelligent Security for the Modern Smart Home
        </p>

        {/* CTA Buttons */}
        <div
          className="hero-animate flex flex-wrap justify-center gap-4 mb-10"
          style={{ animationDelay: '420ms' }}
        >
          <a href="#about" className="btn-primary">
            Explore the Project
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
          <a href="#resources" className="btn-outline">
            View Resources
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </a>
        </div>

        {/* Live terminal */}
        <div
          className="hero-animate mb-6 px-2"
          style={{ animationDelay: '560ms' }}
        >
          <CyberTerminal />
        </div>

        {/* Stat chips */}
        <div
          className="hero-animate stat-chips-row mb-10"
          style={{ animationDelay: '680ms' }}
        >
          {stats.map((s) => (
            <div key={s.label} className="stat-chip">
              <span className="stat-chip-value" style={{ color: s.color }}>
                {s.value}
              </span>
              <span className="stat-chip-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* University meta */}
        <div
          className="hero-animate flex flex-wrap justify-center items-center gap-3 text-xs font-mono tracking-wide"
          style={{ animationDelay: '780ms', color: '#8892a4' }}
        >
          <span
            className="border border-accent-blue/40 rounded px-3 py-1 text-accent-blue"
            style={{ boxShadow: '0 0 8px rgba(0,180,255,0.15)' }}
          >
            SLIIT
          </span>
          <span style={{ color: 'rgba(136,146,164,0.5)' }}>·</span>
          <span>Dept. of Computer Systems Engineering</span>
          <span style={{ color: 'rgba(136,146,164,0.5)' }}>·</span>
          <span>B.Sc. (Hons) in Information Technology, April 2026</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-40 animate-bounce">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#00b4ff" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
