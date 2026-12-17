import { useCallback, useEffect, useRef, useState } from 'react'
import { CEL_COUNT, CEL_HEIGHT, CEL_WIDTH, FACE_COUNT, paintAtlas } from './pixelOshi.js'

// A few thoughts per section. She picks one at random and never says the same line twice in a row.
const remarks = {
  home: [
    'hi hi! I’m pixel Oshi ✦ 28×38 pixels of pure determination.',
    'psst… the good stuff is below the fold. scroll, I’ll race you!',
    'I run on chai, curiosity and exactly eight animation frames.',
  ],
  work: [
    'Recovery Ledger: 36.9% more revenue, 30.5% fewer retries. every retry earns its keep.',
    'Delphy talks back. politely. it asks “but why?” a lot. like me.',
    'MuseMate works offline, because museum wifi is a myth (•‿•)',
    'Wallup pins your to-dos to the desktop so they can’t hide in tab #47.',
    'ten kinds of terrain, one U-Net. it knows mud when it sees it.',
  ],
  experience: [
    'at Kortexity I teach models to see. DINOv3 is a very good student.',
    'Baihub: checkout, React Native, real-time pings. full stack, full heart ♡',
    'Alembic migrations: scary until they aren’t. then just mildly scary.',
  ],
  'open-source': [
    'three merged PRs in Jitsi Meet! screen readers deserve nice labels too ♡',
    'tiny PRs count. one label can make a whole app usable.',
    'OpenStreetMap iD: saving multilingual place names, one keystroke at a time.',
  ],
  about: [
    'five hackathon wins and one tiny 4am regret. worth it ★',
    '9.3 CGPA, and I still count frames on my fingers.',
    'SheFi Season 13 scholar ✦ yes, I’m bragging.',
  ],
  contact: [
    'just one more chapter… then I’ll check my inbox. say hi!',
    'that “Say hello” button? I’ll keep reading till you press it.',
    'reading on the moon. surprisingly good reception up here.',
  ],
  poke: [
    'hehe, that tickles!',
    'boing! ✦',
    'again? ok, one more jump.',
    'you found the secret button (it’s me).',
    'careful, I bounce back. literally.',
  ],
}

// Long enough to read the line once it has finished typing.
const readingTime = (text) => 1800 + text.length * 55

const bubbleWidth = 184
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const blend = (from, to, amount) => from + (to - from) * amount

function PixelFigure() {
  const atlas = useRef(null)
  useEffect(() => {
    const ctx = atlas.current.getContext('2d')
    if (ctx) paintAtlas(ctx)
  }, [])

  return (
    <span className="mascot-figure" aria-hidden="true">
      <span className="mascot-body">
        <span className="mascot-face">
          <canvas className="mascot-cels" ref={atlas} width={CEL_WIDTH * CEL_COUNT} height={CEL_HEIGHT * FACE_COUNT} />
        </span>
      </span>
    </span>
  )
}

function TypedThought({ text }) {
  const [typed, setTyped] = useState(0)
  useEffect(() => {
    if (typed >= text.length) return
    const timer = window.setTimeout(() => setTyped(typed + 1), text[typed] === ' ' ? 12 : 28)
    return () => window.clearTimeout(timer)
  }, [typed, text])

  // The untyped rest stays in the layout, invisible, so words never jump lines while typing.
  return (
    <>
      {text.slice(0, typed)}
      <span className="speech-caret" data-done={typed >= text.length} />
      <span className="speech-rest">{text.slice(typed)}</span>
    </>
  )
}

function moonPerch(canvas) {
  const bounds = canvas.getBoundingClientRect()
  // The canvas uses object-fit: cover. Match its crop when mapping the painted moon to the page.
  const scale = Math.max(bounds.width / canvas.width, bounds.height / canvas.height)
  return {
    x: bounds.left + (bounds.width - canvas.width * scale) / 2 + Number(canvas.dataset.moonX) * scale,
    y: bounds.top + (bounds.height - canvas.height * scale) / 2 + Number(canvas.dataset.moonTop) * scale,
  }
}

function readScene(elements) {
  const width = document.documentElement.clientWidth
  const height = window.innerHeight
  const scroll = Math.max(0, window.scrollY)
  const frame = elements.shell.getBoundingClientRect()
  const compact = width < 680
  const introBottom = elements.hero.getBoundingClientRect().bottom + scroll
  const entry = clamp(scroll / (compact ? 115 : 355), 0, 1)
  const journey = clamp(scroll / 380, 0, 1)
  const gutter = width - frame.right
  const roam = Math.sin(scroll / 116) * clamp((gutter - 55) / 2, 3, 36)
  const outside = width - 62 - clamp((gutter - 90) * .4, 0, 85) + roam
  const startY = compact ? 75 : Math.max(152, Math.min(introBottom - 113, height - 145))
  const roadY = height - 125 + Math.sin(scroll / 146) * (compact ? 14 : 37)
  const perch = moonPerch(elements.moon)
  const approach = clamp((height - 28 - perch.y) / 108, 0, 1)
  const size = blend(blend(.9, .68, journey), .76, approach)
  let section = 'home'

  for (const element of elements.sections) {
    if (element.getBoundingClientRect().top < Math.min(215, height * .37)) section = element.id
  }
  if (approach === 1) section = 'contact'

  return {
    width,
    gutter,
    size,
    section,
    reading: approach === 1,
    x: blend(blend(frame.right - 83, outside, entry), perch.x - 37 * size, approach),
    y: blend(blend(startY, roadY, journey), perch.y - 88 * size, approach),
  }
}

function placeMascot(node, position) {
  const { x, y, size, width, gutter, reading } = position
  const alongside = x - bubbleWidth - 2
  const inGutter = gutter > bubbleWidth + 30 ? Math.max(width - gutter + 10, alongside) : alongside
  const bubbleLeft = clamp(reading ? x + size * 37 - bubbleWidth / 2 : inGutter, 10, width - bubbleWidth - 10)
  node.style.setProperty('--walk-x', `${Math.round(x)}px`)
  node.style.setProperty('--walk-y', `${Math.round(y)}px`)
  node.style.setProperty('--walk-size', size.toFixed(3))
  node.style.setProperty('--bubble-left', `${Math.round(bubbleLeft - x)}px`)
  node.style.setProperty('--bubble-tail', `${Math.round(clamp(x + size * 32 - bubbleLeft, 19, bubbleWidth - 22))}px`)
}

export function PixelMascot({ resting }) {
  const character = useRef(null)
  const jump = useRef(null)
  const [reaction, setReaction] = useState(false)
  const [speech, setSpeech] = useState(null)
  const lastLine = useRef('')
  const dismiss = useRef(0)

  const think = useCallback((lines) => {
    const fresh = lines.filter((line) => line !== lastLine.current)
    const text = fresh[Math.floor(Math.random() * fresh.length)] ?? lines[0]
    lastLine.current = text
    window.clearTimeout(dismiss.current)
    setSpeech({ text, id: Date.now() })
    dismiss.current = window.setTimeout(() => setSpeech(null), readingTime(text))
  }, [])

  useEffect(() => {
    if (resting) return
    const node = character.current
    const page = node.closest('.portfolio')
    const elements = {
      shell: page.querySelector('.shell'),
      hero: page.querySelector('.hero'),
      moon: page.querySelector('.footer-sky'),
      sections: page.querySelectorAll('main > section[id], footer[id]'),
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let target = readScene(elements)
    let position = target
    let raf = 0
    let idleTimer = 0
    let lastTime = 0
    let needsMeasure = false
    let lastScroll = -Infinity

    function animate(now) {
      raf = 0
      if (needsMeasure) {
        target = readScene(elements)
        needsMeasure = false
      }
      const distance = Math.hypot(target.x - position.x, target.y - position.y)
      const moving = !reduceMotion.matches && (distance > 1.2 || now - lastScroll < 175)
      const easing = distance > 1.2 && !reduceMotion.matches ? 1 - Math.exp(-Math.min(50, now - lastTime || 16) / 94) : 1
      const nextX = blend(position.x, target.x, easing)
      if (Math.abs(nextX - position.x) > .22) node.dataset.facing = nextX < position.x ? 'left' : 'right'
      position = {
        ...target,
        x: nextX,
        y: blend(position.y, target.y, easing),
        size: blend(position.size, target.size, easing),
      }
      node.dataset.running = String(moving)
      node.dataset.reading = String(target.reading && !moving)
      placeMascot(node, { ...position, reading: target.reading && !moving })
      lastTime = moving ? now : 0
      if (moving) raf = window.requestAnimationFrame(animate)
    }

    function queueSpeech() {
      window.clearTimeout(idleTimer)
      window.clearTimeout(dismiss.current)
      setSpeech(null)
      if (reduceMotion.matches) return
      idleTimer = window.setTimeout(() => think(remarks[target.section]), 900)
    }

    function schedule() {
      needsMeasure = true
      if (!raf) raf = window.requestAnimationFrame(animate)
    }

    function onScroll() {
      lastScroll = performance.now()
      schedule()
      queueSpeech()
    }

    animate(performance.now())
    queueSpeech()
    const layout = new ResizeObserver(schedule)
    layout.observe(elements.shell)
    reduceMotion.addEventListener('change', queueSpeech)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      layout.disconnect()
      reduceMotion.removeEventListener('change', queueSpeech)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', schedule)
      window.cancelAnimationFrame(raf)
      window.clearTimeout(idleTimer)
      window.clearTimeout(dismiss.current)
    }
  }, [resting, think])

  useEffect(() => () => {
    window.clearTimeout(jump.current)
    window.clearTimeout(dismiss.current)
  }, [])

  function greet() {
    setReaction(true)
    window.clearTimeout(jump.current)
    jump.current = window.setTimeout(() => setReaction(false), 680)
    think(remarks.poke)
  }

  return (
    <>
      <span className="mascot-static"><PixelFigure /></span>
      <div className="mascot" id="pixel-oshi" ref={character} data-jump={reaction} hidden={resting}>
        {speech && (
          <p className="mascot-speech" aria-hidden="true">
            <span className="speech-box"><TypedThought key={speech.id} text={speech.text} /></span>
          </p>
        )}
        <div className="mascot-scale">
          <span className="mascot-spark" aria-hidden="true">✦</span>
          <button type="button" onClick={greet} aria-label="Make pixel Oshi jump" title="Make pixel Oshi jump">
            <PixelFigure />
          </button>
        </div>
      </div>
    </>
  )
}
