import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: footerRef.current, start: 'top 90%' }
        }
      )
    }, footerRef)
    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="relative border-t border-border">
      <div ref={contentRef} className="px-6 md:px-10 lg:px-16 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
          {/* Left — Branding */}
          <div className="md:col-span-4">
            <a href="#" className="font-display text-3xl font-extrabold tracking-tight block mb-4" data-hover>
              <span className="text-accent">OSHI</span>
              <span className="text-text-dim">SHARMA</span>
            </a>
            <p className="text-sm text-text-muted leading-relaxed max-w-xs">
              Crafting digital experiences with purpose and precision.
            </p>
          </div>

          {/* Center — Contact */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] uppercase tracking-[0.3em] text-text-dim mb-5">Contact</h4>
            <div className="space-y-3">
              <a href="mailto:hello@oshisharma.dev" className="block text-sm text-text-muted hover:text-accent transition-colors" data-hover>
                hello@oshisharma.dev
              </a>
              <span className="block text-sm text-text-dim">Based in India</span>
            </div>
          </div>

          {/* Right — Socials */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] uppercase tracking-[0.3em] text-text-dim mb-5">Socials</h4>
            <div className="flex flex-col gap-3">
              {[
                { name: 'GitHub', url: '#' },
                { name: 'LinkedIn', url: '#' },
                { name: 'Twitter / X', url: '#' },
                { name: 'Instagram', url: '#' },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted hover:text-accent transition-colors"
                  data-hover
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-[11px] uppercase tracking-[0.2em] text-text-dim">
            © {new Date().getFullYear()} Oshi Sharma. All Rights Reserved.
          </span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-text-dim">
            Built with React, Three.js & GSAP
          </span>
        </div>
      </div>
    </footer>
  )
}
