import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const wins = [
  {
    title: 'Built a platform scaling to 10K+ users in its first month.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop',
  },
  {
    title: 'Open-source project featured on GitHub Trending — 500+ stars.',
    image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&h=400&fit=crop',
  },
  {
    title: 'Won "Best UI/UX" at a national-level hackathon.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop',
  },
  {
    title: 'Reduced client page load time by 70% with performance optimization.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
  },
  {
    title: 'Delivered a complete SaaS MVP in under 4 weeks for a YC startup.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop',
  },
  {
    title: 'Designed and shipped a design system adopted by a 50-person team.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
  },
]

export default function Achievements() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' }
        }
      )

      // Horizontal scroll area fades in
      gsap.fromTo(scrollRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.2, ease: 'power3.out',
          scrollTrigger: { trigger: scrollRef.current, start: 'top 85%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-32 md:py-44">
      <div className="px-6 md:px-10 lg:px-16">
        <div className="section-line mb-20" />

        <h2
          ref={headingRef}
          className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.02em] mb-16 md:mb-20"
        >
          You win. <br />
          <span className="text-accent">I grin.</span>
        </h2>
      </div>

      {/* Horizontal scrolling cards — like griflan news section */}
      <div ref={scrollRef} className="horizontal-scroll px-6 md:px-10 lg:px-16 pb-4">
        {wins.map((item, i) => (
          <article
            key={i}
            className="group w-[320px] md:w-[380px] flex-shrink-0 rounded-xl overflow-hidden bg-bg-secondary border border-border hover:border-border-light transition-all duration-400"
            data-hover
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary via-transparent to-transparent" />
            </div>
            <div className="p-6">
              <h3 className="font-display text-lg font-bold leading-snug group-hover:text-accent transition-colors duration-300 mb-4">
                {item.title}
              </h3>
              <span className="text-[12px] uppercase tracking-[0.15em] text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Read More →
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
