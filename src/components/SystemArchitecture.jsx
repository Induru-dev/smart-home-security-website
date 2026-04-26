import { useState } from 'react'
import { useScrollRevealChildren } from '../hooks/useScrollReveal'

const summaryCards = [
  {
    num: '01',
    title: 'Behavioral Fingerprinting & Anomaly Detection',
    desc: 'Unsupervised ML on flow-level features detects novel intrusions. Isolation Forest achieves 96.26% accuracy; Deep Autoencoder ROC-AUC 0.9905 on UNSW-NB15. Progressive automated response escalates mitigation on repeated detections.',
  },
  {
    num: '02',
    title: 'DNS-Based Malicious Domain Detection',
    desc: 'Random Forest classifier on lexical domain features intercepts malicious DNS queries before connections are made. Operates offline on Raspberry Pi for full privacy preservation.',
  },
  {
    num: '03',
    title: 'Application Classification & Self-Hardening',
    desc: 'Ensemble model (Random Forest + Extra Trees + Gradient Boosting) classifies traffic by application. eBPF-based syscall monitoring + Autoencoder (AUC > 0.9) detects abnormal processes and auto-isolates them via OS signals.',
  },
  {
    num: '04',
    title: 'Ontology-Guided LLM Log Summarization',
    desc: 'OWL ontology classifies security log events semantically. Gemma3:1B via Ollama translates logs to plain English. BERTScore F1 = 0.7878. Fully on-device, zero cloud dependency.',
  },
]

export default function SystemArchitecture() {
  const [imgError, setImgError] = useState(false)
  const containerRef = useScrollRevealChildren()

  return (
    <section id="system" className="py-24 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto" ref={containerRef}>
        {/* Label */}
        <div className="fade-in-section mb-4">
          <p className="section-label">// 02 — SYSTEM ARCHITECTURE</p>
        </div>
        <h2 className="fade-in-section delay-100 font-sans font-bold text-white text-3xl md:text-4xl mb-4">
          System Architecture
        </h2>
        <p className="fade-in-section delay-200 font-sans text-text-muted text-base max-w-2xl mb-12 leading-relaxed">
          A holistic edge-deployable security framework integrating four ML-driven components, all running
          on a Raspberry Pi — no cloud, no enterprise infrastructure required.
        </p>

        {/* Architecture diagram */}
        <div className="fade-in-section delay-200 mb-14">
          {!imgError ? (
            <img
              src="/images/diagrams/system-architecture.png"
              alt="Overall System Architecture"
              className="w-full rounded-lg border border-accent-blue/15 shadow-card"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full rounded-lg border border-accent-blue/20 bg-primary flex items-center justify-center"
              style={{ aspectRatio: '16 / 7' }}>
              <div className="text-center">
                <div className="font-mono text-accent-blue/40 text-sm mb-2">[ Architecture Diagram ]</div>
                <div className="font-sans text-text-dim text-xs">
                  Drop your image at <code className="text-accent-blue/60">public/images/diagrams/system-architecture.png</code>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4 summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {summaryCards.map((card, i) => (
            <div
              key={card.num}
              className={`fade-in-section delay-${(i + 1) * 100} card-border p-6 rounded-lg`}
            >
              <div className="font-mono text-accent-blue/30 text-4xl font-bold mb-4 leading-none">
                {card.num}
              </div>
              <h3 className="font-sans font-semibold text-white text-sm mb-3 leading-snug">
                {card.title}
              </h3>
              <p className="font-sans text-text-muted text-xs leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
