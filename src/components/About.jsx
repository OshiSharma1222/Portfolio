import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const imgRef = useRef(null)
  const descRef = useRef(null)
  const linkRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading slides up
      gsap.fromTo(headingRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        }
      )
      // Image reveal
      gsap.fromTo(imgRef.current,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 1.4, ease: 'power4.inOut',
          scrollTrigger: { trigger: imgRef.current, start: 'top 80%' }
        }
      )
      // Description
      gsap.fromTo(descRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.2, ease: 'power3.out',
          scrollTrigger: { trigger: descRef.current, start: 'top 85%' }
        }
      )
      // Link
      gsap.fromTo(linkRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: 'power3.out',
          scrollTrigger: { trigger: linkRef.current, start: 'top 90%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-32 md:py-44 px-6 md:px-10 lg:px-16">
      <div className="section-line mb-20" />

      {/* Heading — Full width, massive */}
      <h2
        ref={headingRef}
        className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.02em] max-w-4xl mb-20"
      >
        A creative developer driven by <span className="text-accent">curiosity</span>, code &amp; craft.
      </h2>

      {/* Two-column: Image + Text */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        {/* Image */}
        <div ref={imgRef} className="relative aspect-[4/5] bg-bg-card rounded-xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1629904853716-f0bc54eea481?w=800&h=1000&fit=crop"
            alt="Developer workspace"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Overlay badge */}
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <span className="text-[11px] uppercase tracking-[0.25em] text-text-muted bg-bg/70 backdrop-blur-sm px-3 py-1.5 rounded-full">
              Based in India
            </span>
          </div>
        </div>

        {/* Text content */}
        <div className="lg:pt-8">
          <p
            ref={descRef}
            className="text-[clamp(1.05rem,1.8vw,1.25rem)] leading-[1.7] text-text-muted mb-8"
          >
            I'm Oshi Sharma — a full-stack developer and creative technologist
            who thrives at the intersection of design and engineering. I build
            performant, visually stunning web experiences with clarity, character,
            and a constant drive to push creative boundaries.
          </p>
          <p className="text-[clamp(1.05rem,1.8vw,1.25rem)] leading-[1.7] text-text-muted mb-12">
            From interactive 3D scenes to scalable SaaS platforms, I bring
            ideas to life using modern tools like React, Three.js, GSAP,
            Node.js, and more. Every pixel matters, every interaction counts.
          </p>

          <a
            ref={linkRef}
            href="#services"
            className="inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.2em] text-text hover:text-accent transition-colors duration-300 group"
            data-hover
          >
            <span>More About My Work</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-1 transition-transform">
              <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
