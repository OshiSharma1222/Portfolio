import { useEffect, useRef, useState } from 'react'
import { PixelMascot } from './PixelMascot.jsx'
import { contributions, email, experience, github, projects, socials } from './portfolio.js'

const artWidth = 280
const artHeight = 66
const moon = { x: 161, y: 28, radius: 17 }
const blues = ['#181b37', '#252852', '#41427e', '#6352a4', '#a48cda', '#dec9fe']
const navigation = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'open-source', label: 'Open source' },
]

function noise(x, y) {
  const sample = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return sample - Math.floor(sample)
}

function drawSky(canvas, footer) {
  const ctx = canvas?.getContext('2d')
  if (!ctx) return
  ctx.clearRect(0, 0, artWidth, artHeight)

  for (let y = 0; y < artHeight; y += 1) {
    for (let x = 0; x < artWidth; x += 1) {
      const grain = noise(x, y)
      if (footer) {
        const ridge = 46 - 11 * Math.sin(x / 42) - 6 * Math.sin(x / 18 + 1)
        const moonX = x - moon.x
        const moonY = y - moon.y
        const inMoon = moonX ** 2 + moonY ** 2 < moon.radius ** 2
        if (y > ridge) {
          const level = y < ridge + 2 ? 2 : Math.max(0, 2 - Math.floor((y - ridge) / 8))
          if (grain < .8 - (y - ridge) / 67) ctx.fillStyle = blues[level]
          else continue
        } else if (inMoon) {
          ctx.fillStyle = grain > .67 ? '#a78bd4' : '#e2ccf5'
        } else if (grain > .993 && y > 5) {
          ctx.fillStyle = grain > .998 ? '#ceb3f3' : '#6a659e'
        } else continue
      } else {
        const wave = 22 + 12 * Math.sin(x / 36 - .75) + 6 * Math.sin(x / 13)
        const ribbon = 12 * Math.sin(x / 70 + 1.6)
        const strength = Math.max(0, 1 - Math.abs(y - wave) / 19, .72 - Math.abs(y - (wave + ribbon + 14)) / 20)
        const contour = Math.sin((y - wave) * .87)
        if (grain > strength * (.47 + contour * .24) || strength < .04) continue
        const level = Math.min(5, Math.floor(strength * 4.5 + grain))
        ctx.fillStyle = x > 196 && grain > .35 ? ['#1d1a33', '#422846', '#6d405e', '#955b78', '#c7899e', '#ffc7c5'][level] : blues[level]
      }
      ctx.fillRect(x, y, 1, 1)
    }
  }
}

function PixelSky({ footer = false }) {
  const canvas = useRef(null)
  useEffect(() => { drawSky(canvas.current, footer) }, [footer])
  return <canvas className={footer ? 'footer-sky' : 'hero-sky'} ref={canvas} width={artWidth} height={artHeight}
    data-moon-x={footer ? moon.x : undefined} data-moon-top={footer ? moon.y - moon.radius : undefined} aria-hidden="true" />
}

function SectionTitle({ children, href, link }) {
  return (
    <div className="section-title">
      <h2>{children}</h2>
      {href && <a className="quiet-link" href={href}>{link}</a>}
    </div>
  )
}

function MainNavigation() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id))
    let frame = 0

    function update() {
      frame = 0
      const current = sections.find(section => {
        const { top, bottom } = section.getBoundingClientRect()
        return top <= 96 && bottom > 96
      })
      setActive(current?.id ?? '')
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    const layout = new ResizeObserver(schedule)
    sections.forEach(section => layout.observe(section))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      layout.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <nav aria-label="Main navigation">
      {navigation.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>
      ))}
    </nav>
  )
}

function Project({ project }) {
  return (
    <details className="project" data-accent={project.accent}>
      <summary>
        <span className="project-glyph" aria-hidden="true">{project.glyph}</span>
        <span className="project-row-title">{project.name}</span>
        <span className="project-category">{project.kind}</span>
        <span className="disclosure" aria-hidden="true" />
      </summary>
      <div className="project-info">
        <p>{project.summary}</p>
        {project.detail && <p>{project.detail}</p>}
        <div className="project-meta">
          <ul className="project-stack mono" aria-label="Tech stack">
            {project.stack.map(technology => <li key={technology}>{technology}</li>)}
          </ul>
          <a className="text-link" href={`${github}/${project.repo}`} aria-label={`View ${project.name} source on GitHub`}>View source</a>
        </div>
      </div>
    </details>
  )
}

function Footer({ resting, onToggleMascot }) {
  return (
    <footer id="contact" className="footer">
      <div className="footer-inner">
        <blockquote>“Write down what ‘done’ looks like, build it, then test it in the real app, not just in the tests.”</blockquote>
        <cite className="mono">Oshi Sharma · <a href={github}>How I work</a></cite>
        <div className="footer-contact">
          <div><h2>Let’s talk</h2><p>Open to engineering internships and open source collaborations.</p></div>
          <a className="pill pill-accent" href={`mailto:${email}`}>Say hello</a>
        </div>
        <nav aria-label="Social links" className="footer-links">
          {socials.map(([label, url]) => <a key={label} href={url}>{label}</a>)}
        </nav>
      </div>
      <div className="footer-night"><PixelSky footer /></div>
      <div className="footer-bottom mono">
        <span>© {new Date().getFullYear()} Oshi Sharma</span>
        <button type="button" onClick={onToggleMascot} aria-controls="pixel-oshi">{resting ? 'Show pixel Oshi' : 'Hide pixel Oshi'}</button>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  )
}

export default function App() {
  const [resting, setResting] = useState(false)
  return (
    <div className="portfolio" id="home">
      <a className="skip" href="#main">Skip to content</a>
      <div className="shell">
        <header className="header">
          <a href="#home" className="wordmark" aria-label="Oshi Sharma, home">os<span>.</span></a>
          <MainNavigation />
          <a className="pill header-github" href={github} aria-label="Oshi Sharma on GitHub">
            <span className="github-long">GitHub</span><span className="github-short" aria-hidden="true">GH</span>
          </a>
        </header>

        <main id="main" tabIndex={-1}>
          <section className="hero" aria-labelledby="intro-title">
            <PixelSky />
            <div className="hero-copy">
              <div className="identity"><h1 id="intro-title">Oshi Sharma</h1><span className="location mono">New Delhi, India</span></div>
              <p className="hero-role">Software engineer &amp; open source contributor</p>
              <p className="hero-description">I build Python backends and train vision models at Kortexity. On the side, I build small tools for everything from failed payments to offline museum tours.</p>
              <div className="hero-actions">
                <a className="pill pill-accent" href="#work">Explore projects</a>
                <a className="pill" href="#contact">Get in touch</a>
              </div>
            </div>
          </section>

          <section className="content-section" id="work">
            <SectionTitle href={`${github}?tab=repositories`} link="All repositories">Selected work</SectionTitle>
            <div className="section-body project-list">{projects.map(project => <Project key={project.repo} project={project} />)}</div>
          </section>

          <section className="content-section" id="experience">
            <SectionTitle>Experience</SectionTitle>
            <div className="section-body">
              {experience.map(job => (
                <article className="experience-row" key={job.name}>
                  <div className="experience-title"><h3>{job.name}</h3><p className="mono date">{job.date}</p></div>
                  <p className="role">{job.role}</p>
                  <p>{job.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="content-section" id="open-source">
            <SectionTitle>Open source</SectionTitle>
            <div className="section-body">
              {contributions.map(entry => (
                <article className="contribution" key={entry.repo}>
                  <h3>{entry.name}</h3>
                  <p>{entry.detail}</p>
                  <div className="pulls" aria-label={`${entry.name} pull requests`}>
                    {entry.pulls.map(pull => <a className="mono" key={pull} href={`https://github.com/${entry.repo}/pull/${pull}`} aria-label={`${entry.name} pull request ${pull}`}>#{pull}</a>)}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="content-section" id="about">
            <SectionTitle>Education &amp; community</SectionTitle>
            <div className="section-body about-columns">
              <div><h3>VIPS, GGSIPU</h3><p>B.Tech in Computer Science and Engineering. Expected 2027 · 9.3/10 CGPA.</p></div>
              <div><h3>Hackathons &amp; SheFi</h3><p>Five hackathon wins across healthcare, finance, and UI/UX. SheFi Season 13 Scholar.</p></div>
            </div>
          </section>
        </main>
        <Footer resting={resting} onToggleMascot={() => setResting(value => !value)} />
      </div>
      <PixelMascot resting={resting} />
    </div>
  )
}
