import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'About',       href: '#about' },
  { label: 'System',      href: '#system' },
  { label: 'Methodology', href: '#methodology' },
  { label: 'Milestones',  href: '#milestones' },
  { label: 'Resources',   href: '#resources' },
  { label: 'Team',        href: '#team' },
  { label: 'Contact',     href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-primary/90 backdrop-blur-md border-b border-accent-blue/15'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 no-underline">
          <span className="font-mono text-accent-blue font-bold text-sm tracking-wider">[SH]</span>
          <span className="font-sans font-semibold text-white text-base tracking-wide">SecureHome</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-6 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-sans text-sm text-text-muted hover:text-white transition-colors duration-200 no-underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer bg-transparent border-0"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 bg-primary/95 backdrop-blur-md border-b border-accent-blue/15' : 'max-h-0'
        }`}
      >
        <ul className="list-none m-0 p-0 px-6 pb-4">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-border-dim/40 last:border-0">
              <a
                href={link.href}
                onClick={handleLinkClick}
                className="block py-3 font-sans text-sm text-text-muted hover:text-white transition-colors duration-200 no-underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
