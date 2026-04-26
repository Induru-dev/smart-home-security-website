import { useState } from 'react'
import { useScrollRevealChildren } from '../hooks/useScrollReveal'

const methodologyData = [
  {
    id: 1,
    num: '01',
    title: 'Behavioral Fingerprinting & Unsupervised Anomaly Detection',
    member: 'PERERA A.I.S.',
    memberId: 'IT22112378',
    diagram: '/images/diagrams/component1.png',
    desc: `A 14-feature candidate set is reduced to a 10-feature behavioral fingerprint using Pearson correlation analysis. Five unsupervised models — Isolation Forest, LOF, OCSVM, KNN, and Deep Autoencoder — are trained exclusively on normal UNSW-NB15 traffic using a leakage-free evaluation protocol. The complete pipeline runs on Raspberry Pi with an automated escalating response mechanism: logging on first detection, rate-limiting on repeated detections, and full blocking after threshold breach.`,
    pills: ['Python', 'Scikit-learn', 'TensorFlow', 'UNSW-NB15', 'Raspberry Pi'],
  },
  {
    id: 2,
    num: '02',
    title: 'DNS-Based Malicious Domain Detection',
    member: 'ABEYSINGHE B.K.C.K.',
    memberId: 'IT22091666',
    diagram: '/images/diagrams/component2.png',
    desc: `Lexical features including domain length, Shannon entropy, digit ratio, n-gram patterns, and TLD type are extracted from raw domain name strings. A Random Forest classifier trained on Cisco Umbrella and PhishTank datasets intercepts malicious queries at the local DNS resolver layer before any connection is established. The entire model runs offline on Raspberry Pi, preserving complete user privacy while blocking C2 infrastructure and phishing domains in real time.`,
    pills: ['Python', 'Scikit-learn', 'Random Forest', 'PhishTank', 'Raspberry Pi'],
  },
  {
    id: 3,
    num: '03',
    title: 'Application Classification & Self-Hardening',
    member: 'IDDAMALGODA K.A.W.R.B',
    memberId: 'IT22253330',
    diagram: '/images/diagrams/component3.jpeg',
    desc: `Network traffic flows are classified by application using an ensemble of Random Forest, Extra Trees, and Gradient Boosting models applied to statistical flow-level features. At the host level, eBPF kernel probes capture system call sequences per process. An Autoencoder trained on normal syscall distributions identifies anomalous process behavior with AUC exceeding 0.9. Detected malicious or high-risk processes are automatically isolated using SIGSTOP and SIGKILL OS signals without any manual intervention.`,
    pills: ['Python', 'eBPF', 'Scikit-learn', 'TensorFlow', 'Raspberry Pi'],
  },
  {
    id: 4,
    num: '04',
    title: 'Ontology-Guided LLM Log Summarization',
    member: 'HENNAYAKE H.M.P.P.',
    memberId: 'IT22234070',
    diagram: '/images/diagrams/component4.jpeg',
    desc: `A custom OWL ontology with SPARQL querying classifies 216 curated smart home security log events into semantic categories including intrusion attempts, DNS anomalies, process anomalies, and policy violations. Category-augmented prompts are passed to the Gemma3:1B language model running via Ollama on Raspberry Pi 5. A Flask web dashboard presents plain-language summaries to homeowners. The system achieves a BERTScore F1 of 0.7878, outperforming both zero-shot and fine-tuned baselines while maintaining complete on-device privacy.`,
    pills: ['Python', 'OWL', 'SPARQL', 'Ollama', 'Gemma3', 'Flask', 'Raspberry Pi'],
  },
]

const techIcons = [
  { name: 'Python',       cls: 'devicon-python-plain colored' },
  { name: 'TensorFlow',   cls: 'devicon-tensorflow-original colored' },
  { name: 'Scikit-learn', cls: 'devicon-scikitlearn-plain colored' },
  { name: 'Flask',        cls: 'devicon-flask-original text-white' },
  { name: 'NumPy',        cls: 'devicon-numpy-plain colored' },
  { name: 'Pandas',       cls: 'devicon-pandas-plain colored' },
  { name: 'Jupyter',      cls: 'devicon-jupyter-plain colored' },
  { name: 'Docker',       cls: 'devicon-docker-plain colored' },
  { name: 'React',        cls: 'devicon-react-original colored' },
  { name: 'Ubuntu',       cls: 'devicon-ubuntu-plain colored' },
]

function DiagramImg({ src, alt }) {
  const [err, setErr] = useState(false)
  if (err) {
    return (
      <div
        className="w-full rounded-lg border border-accent-blue/20 bg-primary flex items-center justify-center"
        style={{ aspectRatio: '4/3' }}
      >
        <span className="font-mono text-accent-blue/30 text-sm">[{alt}]</span>
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      className="w-full rounded-lg border border-accent-blue/10 shadow-card object-cover"
      style={{ maxHeight: '380px' }}
      onError={() => setErr(true)}
    />
  )
}

export default function Methodology() {
  const containerRef = useScrollRevealChildren()

  return (
    <section id="methodology" className="py-24 px-6 bg-primary">
      <div className="max-w-7xl mx-auto" ref={containerRef}>
        {/* Label */}
        <div className="fade-in-section mb-4">
          <p className="section-label">// 03 — METHODOLOGY</p>
        </div>
        <h2 className="fade-in-section delay-100 font-sans font-bold text-white text-3xl md:text-4xl mb-4">
          Research Methodology
        </h2>
        <p className="fade-in-section delay-200 font-sans text-text-muted text-base max-w-2xl mb-16 leading-relaxed">
          Four independent ML-driven modules that collectively form a unified, edge-deployable smart home
          security controller.
        </p>

        {/* Alternating methodology cards */}
        <div className="space-y-24 mb-24">
          {methodologyData.map((item, index) => (
            <div
              key={item.id}
              className={`fade-in-section relative flex flex-col ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } gap-10 items-center`}
            >
              {/* Number badge */}
              <div
                className="hidden md:flex absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 z-10
                  w-10 h-10 rounded-full border border-accent-blue/30 bg-secondary
                  items-center justify-center font-mono text-accent-blue text-xs font-bold"
              >
                {item.num}
              </div>

              {/* Image */}
              <div className="w-full md:w-1/2">
                <DiagramImg src={item.diagram} alt={`Component ${item.num} Diagram`} />
              </div>

              {/* Text */}
              <div className="w-full md:w-1/2">
                {/* Mobile number badge */}
                <div className="flex items-center gap-3 mb-3 md:hidden">
                  <span className="font-mono text-accent-blue text-sm font-bold">{item.num}</span>
                  <span className="h-px flex-1 bg-accent-blue/20" />
                </div>

                <p className="font-mono text-accent-blue text-xs tracking-widest uppercase mb-2 opacity-70">
                  Component {item.num}
                </p>
                <h3 className="font-sans font-bold text-white text-xl mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="font-mono text-accent-green text-xs mb-4">
                  {item.member} &nbsp;|&nbsp; {item.memberId}
                </p>
                <p className="font-sans text-text-muted text-sm leading-relaxed mb-6">
                  {item.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.pills.map((pill) => (
                    <span key={pill} className="tech-pill">{pill}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Technologies Used */}
        <div className="fade-in-section">
          <h3 className="font-sans font-semibold text-white text-lg mb-8 text-center">
            Technologies Used
          </h3>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-11 gap-6 justify-items-center">
            {techIcons.map((icon) => (
              <div key={icon.name} className="flex flex-col items-center gap-2 group">
                <i
                  className={`${icon.cls} text-4xl opacity-70 group-hover:opacity-100 transition-opacity duration-200`}
                  title={icon.name}
                />
                <span className="font-mono text-text-dim text-xs text-center leading-tight">{icon.name}</span>
              </div>
            ))}
            {/* Raspberry Pi — uses direct CDN SVG */}
            <div className="flex flex-col items-center gap-2 group">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/raspberrypi/raspberrypi-original.svg"
                alt="Raspberry Pi"
                title="Raspberry Pi"
                className="w-9 h-9 opacity-70 group-hover:opacity-100 transition-opacity duration-200"
              />
              <span className="font-mono text-text-dim text-xs text-center leading-tight">Raspberry Pi</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
