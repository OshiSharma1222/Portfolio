import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
]

export default function Navbar() {
  const navRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    gsap.fromTo(navRef.current, { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, delay: 0.3, ease: 'power4.out' })

    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'py-4 backdrop-blur-xl bg-bg/80 border-b border-border' : 'py-6 bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-10 lg:px-16">
        {/* Logo */}
        <a href="#" className="font-display text-2xl font-extrabold tracking-tight z-50 relative" data-hover>
          <span className="text-accent">OSHI</span>
          <span className="text-text-dim">SHARMA</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="line-through-accent text-[13px] uppercase tracking-[0.2em] text-text-muted hover:text-text transition-colors duration-300"
              data-hover
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-6 px-6 py-2.5 text-[12px] uppercase tracking-[0.2em] border border-border-light text-text-muted rounded-full hover:border-accent hover:text-accent transition-all duration-400"
            data-hover
          >
            Let's Connect
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden z-50 relative flex flex-col gap-[5px]" aria-label="Menu" data-hover>
          <span className={`block w-6 h-[1.5px] bg-text transition-all duration-300 ${open ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
          <span className={`block w-6 h-[1.5px] bg-text transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-[1.5px] bg-text transition-all duration-300 ${open ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`fixed inset-0 bg-bg z-40 flex flex-col items-center justify-center gap-10 transition-all duration-600 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {navLinks.map((l) => (
          <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="font-display text-5xl font-bold text-text hover:text-accent transition-colors" data-hover>
            {l.label}
          </a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)} className="mt-4 px-8 py-3 border border-accent text-accent text-lg tracking-widest rounded-full" data-hover>
          Let's Connect
        </a>
      </div>
    </nav>
  )
}
