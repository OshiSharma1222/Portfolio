import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const headlineWords = ['Crafting', 'Digital', 'Experiences.']

export default function Hero() {
  const sectionRef = useRef(null)
  const wordsRef = useRef([])
  const taglineRef = useRef(null)
  const ctaRef = useRef(null)
  const badgeRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.6 })

    // Each word falls in from above with stagger
    wordsRef.current.forEach((el, i) => {
      if (!el) return
      tl.to(
        el.querySelector('.word-inner'),
        { y: '0%', duration: 1.2, ease: 'power4.out' },
        0.15 * i
      )
    })

    // Tagline
    tl.fromTo(taglineRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.5')
    // CTA
    tl.fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
    // Badge
    tl.fromTo(badgeRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.5')
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col justify-center px-6 md:px-10 lg:px-16 pt-28 pb-20">
      {/* Massive Headline */}
      <h1 className="font-display leading-[0.9] tracking-[-0.03em] mb-12">
        {headlineWords.map((word, i) => (
          <span key={i} ref={(el) => (wordsRef.current[i] = el)} className="word-mask block">
            <span
              className={`word-inner text-[clamp(3.5rem,13vw,12rem)] font-extrabold ${
                i === headlineWords.length - 1 ? 'text-accent' : 'text-text'
              }`}
            >
              {word}
            </span>
          </span>
        ))}
      </h1>

      {/* Tagline + CTA row — like griflan's subtitle area */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mt-4">
        <p
          ref={taglineRef}
          className="max-w-lg text-[clamp(1rem,2.2vw,1.35rem)] leading-relaxed text-text-muted opacity-0"
        >
          A full-stack developer & creative technologist specializing in building stunning digital experiences for&nbsp;
          <span className="text-text">SaaS</span>,&nbsp;
          <span className="text-text">startups</span>, and&nbsp;
          <span className="text-text">ambitious brands</span>.
        </p>

        <div ref={ctaRef} className="flex items-center gap-6 opacity-0 shrink-0">
          <a
            href="#work"
            className="px-8 py-3 text-[12px] uppercase tracking-[0.25em] border border-border-light text-text rounded-full hover:border-accent hover:text-accent transition-all duration-400"
            data-hover
          >
            My Work
          </a>
          <span className="text-text-dim text-sm hidden md:block">Crafting with purpose since 2023</span>
        </div>
      </div>

      {/* Bottom-left badge */}
      <div ref={badgeRef} className="absolute bottom-10 left-6 md:left-10 lg:left-16 opacity-0">
        <span className="text-[11px] uppercase tracking-[0.3em] text-text-dim">
          Developer & Creative Technologist
        </span>
      </div>

      {/* Bottom-right scroll indicator */}
      <div className="absolute bottom-10 right-6 md:right-10 lg:right-16 flex flex-col items-center gap-2">
        <span className="text-[11px] uppercase tracking-[0.2em] text-text-dim rotate-90 origin-center translate-x-3 mb-6">Scroll</span>
        <div className="w-[1px] h-12 bg-border-light relative overflow-hidden">
          <div className="w-full h-4 bg-accent animate-bounce absolute top-0" />
        </div>
      </div>
    </section>
  )
}
