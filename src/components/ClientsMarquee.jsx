import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const row1 = ['React', 'Next.js', 'Three.js', 'GSAP', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL', 'Tailwind CSS', 'Docker', 'AWS', 'Python', 'GraphQL', 'Redis', 'Figma', 'Blender', 'Firebase', 'Git']
const row2 = ['JavaScript', 'HTML/CSS', 'Vite', 'Express', 'Prisma', 'Supabase', 'Vercel', 'Linux', 'REST APIs', 'WebSockets', 'GLSL', 'Framer Motion', 'Zustand', 'CI/CD', 'Stripe', 'OpenAI', 'Webpack', 'Canvas']

export default function ClientsMarquee() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const doubled1 = [...row1, ...row1]
  const doubled2 = [...row2, ...row2]

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      <div className="px-6 md:px-10 lg:px-16 mb-14">
        <div className="section-line mb-16" />
        <h2
          ref={headingRef}
          className="font-display text-[clamp(1.5rem,3.5vw,2.5rem)] font-bold tracking-[-0.01em]"
        >
          Tech I <span className="text-accent">work with.</span>
        </h2>
      </div>

      {/* Row 1 — left scroll */}
      <div className="flex overflow-hidden py-3">
        <div className="marquee-track">
          {doubled1.map((t, i) => (
            <span
              key={`a-${i}`}
              className="flex-shrink-0 px-5 py-2.5 border border-border rounded-full text-[12px] uppercase tracking-[0.18em] text-text-muted whitespace-nowrap hover:border-accent hover:text-accent transition-all duration-300"
              data-hover
            >
              {t}
            </span>
          ))}
        </div>
        <div className="marquee-track" aria-hidden>
          {doubled1.map((t, i) => (
            <span
              key={`a2-${i}`}
              className="flex-shrink-0 px-5 py-2.5 border border-border rounded-full text-[12px] uppercase tracking-[0.18em] text-text-muted whitespace-nowrap"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Row 2 — right scroll */}
      <div className="flex overflow-hidden py-3 mt-3">
        <div className="marquee-track marquee-reverse">
          {doubled2.map((t, i) => (
            <span
              key={`b-${i}`}
              className="flex-shrink-0 px-5 py-2.5 border border-border-light rounded-full text-[12px] uppercase tracking-[0.18em] text-text-dim whitespace-nowrap hover:border-accent hover:text-accent transition-all duration-300"
              data-hover
            >
              {t}
            </span>
          ))}
        </div>
        <div className="marquee-track marquee-reverse" aria-hidden>
          {doubled2.map((t, i) => (
            <span
              key={`b2-${i}`}
              className="flex-shrink-0 px-5 py-2.5 border border-border-light rounded-full text-[12px] uppercase tracking-[0.18em] text-text-dim whitespace-nowrap"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
