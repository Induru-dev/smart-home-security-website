const navLinks = [
  { label: 'About',       href: '#about' },
  { label: 'System',      href: '#system' },
  { label: 'Methodology', href: '#methodology' },
  { label: 'Milestones',  href: '#milestones' },
  { label: 'Resources',   href: '#resources' },
  { label: 'Team',        href: '#team' },
  { label: 'Contact',     href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-accent-blue/12 bg-primary">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/images/logo/logo.png"
                alt="SecureHome"
                className="h-9 w-auto object-contain opacity-90"
              />
              <span className="font-sans font-semibold text-white text-base">SecureHome</span>
            </div>
            <p className="font-sans text-text-muted text-xs leading-relaxed max-w-xs">
              A Centralized Smart Home Network Security Controller with Machine Learning-Based
              Detection and Automated Response.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-mono text-accent-blue text-xs tracking-widest uppercase mb-4">
              Quick Links
            </p>
            <ul className="list-none m-0 p-0 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-text-muted text-xs hover:text-white transition-colors duration-200 no-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Research info */}
          <div>
            <p className="font-mono text-accent-blue text-xs tracking-widest uppercase mb-4">
              Research Info
            </p>
            <dl className="space-y-2">
              {[
                ['Research ID',  'RP-25-26J-004'],
                ['Institution',  'SLIIT'],
                ['Department',   'Dept. of Computer Systems Engineering'],
                ['Degree',       'B.Sc. (Hons) in Information Technology'],
                ['Year',         'April 2026'],
              ].map(([key, val]) => (
                <div key={key}>
                  <dt className="font-mono text-text-dim text-xs inline">{key}: </dt>
                  <dd className="font-sans text-text-muted text-xs inline">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border-dim/30 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-text-dim text-xs text-center sm:text-left">
            © 2026 SecureHome &nbsp;·&nbsp; RP-25-26J-004 &nbsp;·&nbsp;
            SLIIT — Department of Computer Systems Engineering
          </p>
          <a
            href="#home"
            className="font-mono text-xs text-accent-blue/60 hover:text-accent-blue transition-colors no-underline flex items-center gap-1"
          >
            ↑ Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
