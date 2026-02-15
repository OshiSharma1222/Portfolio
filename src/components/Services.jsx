import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const categories = [
  { word: 'FRONTEND', color: 'text-accent' },
  { word: 'FULLSTACK', color: 'text-text' },
  { word: 'CREATIVE', color: 'text-accent' },
]

const details = [
  {
    title: 'Frontend Development',
    desc: 'Pixel-perfect interfaces built with React, Next.js, and modern CSS. Interactive, accessible, and blazing fast. Every component is crafted to feel alive.',
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
  },
  {
    title: 'Full-Stack Engineering',
    desc: 'Robust, scalable architectures with secure APIs, real-time capabilities, and optimized databases. From concept to production, end-to-end.',
    tools: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
  },
  {
    title: 'Creative & 3D Web',
    desc: 'Immersive 3D experiences, WebGL shaders, and creative coding that push what\'s possible in the browser. Motion, depth, and interactivity.',
    tools: ['Three.js', 'React Three Fiber', 'GLSL', 'Blender', 'Canvas API'],
  },
]

export default function Services() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const wordsRef = useRef([])
  const cardsRef = useRef([])
  const linkRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading
      gsap.fromTo(headingRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' }
        }
      )

      // Big category words — each scales up
      wordsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(el,
          { y: 80, opacity: 0, scale: 0.85 },
          { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 88%' }
          }
        )
      })

      // Detail cards
      cardsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(el,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' }
          }
        )
      })

      // Link
      if (linkRef.current) {
        gsap.fromTo(linkRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out',
            scrollTrigger: { trigger: linkRef.current, start: 'top 92%' }
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="relative py-32 md:py-44 px-6 md:px-10 lg:px-16">
      <div className="section-line mb-20" />

      {/* "I know what I'm good at!" */}
      <h2
        ref={headingRef}
        className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.02em] mb-16 md:mb-24"
      >
        I know what <br className="hidden md:block" />
        I'm <span className="text-accent">good at.</span>
      </h2>

      {/* 3 massive category words — like BRANDING / DIGITAL / MOTION */}
      <div className="flex flex-col gap-4 md:gap-6 mb-24 md:mb-32">
        {categories.map((cat, i) => (
          <div
            key={cat.word}
            ref={(el) => (wordsRef.current[i] = el)}
            className="flex items-center gap-6 md:gap-10 group"
            data-hover
          >
            <span className="text-[11px] uppercase tracking-[0.25em] text-text-dim font-mono w-8">
              0{i + 1}
            </span>
            <span
              className={`font-display text-[clamp(3rem,12vw,10rem)] font-extrabold leading-[0.95] tracking-[-0.04em] ${cat.color} transition-colors duration-300 group-hover:text-accent`}
            >
              {cat.word}
            </span>
          </div>
        ))}
      </div>

      {/* Detail cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
        {details.map((d, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className="p-8 rounded-xl border border-border bg-bg-secondary hover:border-border-light transition-colors duration-400 group"
            data-hover
          >
            <span className="text-[11px] uppercase tracking-[0.25em] text-accent mb-4 block">0{i + 1}</span>
            <h3 className="font-display text-xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
              {d.title}
            </h3>
            <p className="text-sm text-text-muted leading-relaxed mb-6">{d.desc}</p>
            <div className="flex flex-wrap gap-2">
              {d.tools.map((t) => (
                <span key={t} className="text-[11px] uppercase tracking-[0.15em] px-3 py-1 rounded-full border border-border text-text-dim group-hover:border-border-light group-hover:text-text-muted transition-all duration-300">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div ref={linkRef} className="mt-16">
        <a
          href="#contact"
          className="inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.2em] text-text-muted hover:text-accent transition-colors group"
          data-hover
        >
          <span>Explore My Services</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-1 transition-transform">
            <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </section>
  )
}
