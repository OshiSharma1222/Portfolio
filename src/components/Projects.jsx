import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  { title: 'E-Commerce Platform', tags: 'Full-Stack, React, Node.js', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=600&fit=crop' },
  { title: 'SaaS Dashboard', tags: 'SaaS, React, D3.js', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=600&fit=crop' },
  { title: '3D Configurator', tags: 'Three.js, WebGL, React', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=900&h=600&fit=crop' },
  { title: 'AI Content Tool', tags: 'AI, Python, React', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&h=600&fit=crop' },
  { title: 'Social Platform', tags: 'React Native, Firebase', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=900&h=600&fit=crop' },
  { title: 'Portfolio Builder', tags: 'Next.js, GSAP, Creative', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&h=600&fit=crop' },
]

export default function Projects() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const rowsRef = useRef([])
  const [hoveredIdx, setHoveredIdx] = useState(-1)
  const imgRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' }
        }
      )
      rowsRef.current.forEach((row, i) => {
        if (!row) return
        gsap.fromTo(row,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 90%' }
          }
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  // Floating preview image follows cursor
  useEffect(() => {
    const onMove = (e) => {
      if (imgRef.current && hoveredIdx >= 0) {
        gsap.to(imgRef.current, { x: e.clientX - 160, y: e.clientY - 120, duration: 0.4, ease: 'power2.out' })
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [hoveredIdx])

  return (
    <section id="work" ref={sectionRef} className="relative py-32 md:py-44 px-6 md:px-10 lg:px-16">
      <div className="section-line mb-20" />

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
        <h2
          ref={headingRef}
          className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.02em]"
        >
          Selected <span className="text-accent">work.</span>
        </h2>
        <a
          href="#"
          className="text-[12px] uppercase tracking-[0.2em] text-text-muted hover:text-accent transition-colors border-b border-text-dim hover:border-accent pb-1"
          data-hover
        >
          View All Work
        </a>
      </div>

      {/* Project list — vertical rows like griflan */}
      <div className="relative">
        {projects.map((project, i) => (
          <a
            key={i}
            href="#"
            ref={(el) => (rowsRef.current[i] = el)}
            className="group flex flex-col md:flex-row md:items-center justify-between py-7 md:py-9 border-t border-border transition-colors duration-300 hover:border-accent/40"
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(-1)}
            data-hover
          >
            <h3 className="font-display text-[clamp(1.5rem,3.5vw,2.8rem)] font-bold leading-tight group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
            <span className="text-[13px] uppercase tracking-[0.15em] text-text-muted mt-2 md:mt-0">
              {project.tags}
            </span>
          </a>
        ))}
        {/* Bottom border */}
        <div className="border-t border-border" />

        {/* Floating image preview (desktop only) */}
        <div
          ref={imgRef}
          className={`fixed top-0 left-0 w-[320px] h-[220px] rounded-xl overflow-hidden pointer-events-none z-30 hidden lg:block transition-opacity duration-300 ${
            hoveredIdx >= 0 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {hoveredIdx >= 0 && (
            <img
              src={projects[hoveredIdx]?.image}
              alt=""
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </div>
    </section>
  )
}
