import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CtaBanner() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const btnRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        }
      )
      gsap.fromTo(btnRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 md:py-44 px-6 md:px-10 lg:px-16">
      <div className="section-line mb-20" />

      <p
        ref={textRef}
        className="font-display text-[clamp(1.6rem,4.5vw,3.5rem)] font-bold leading-[1.2] tracking-[-0.02em] max-w-4xl mb-14"
      >
        I'm a developer at the intersection of design, engineering, and compelling digital craft — building experiences that move people and leave a lasting&nbsp;
        <span className="text-accent">mark.</span>
      </p>

      <a
        ref={btnRef}
        href="mailto:hello@oshisharma.dev"
        className="inline-flex items-center gap-4 px-10 py-4 text-[13px] uppercase tracking-[0.25em] border border-accent text-accent rounded-full hover:bg-accent hover:text-bg transition-all duration-400 group"
        data-hover
      >
        <span>Let's Connect</span>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
          <path d="M1 17L17 1M17 1H5M17 1V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </a>
    </section>
  )
}
