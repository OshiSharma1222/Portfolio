import { useEffect, useRef, useState } from 'react'

const remarks = {
  home: 'Hi, I’m pixel Oshi. I take the scenic route through the stack.',
  work: 'Recovery Ledger rule: every retry has to earn its keep.',
  experience: 'At Kortexity I train models to see, then build the APIs that put them to work.',
  'open-source': 'A screen reader label can take one line and make all the difference.',
  about: 'Five hackathon wins, and the best part is still building with a team.',
  contact: 'Just one more chapter. The pull request can wait.',
}

const assetBase = import.meta.env.BASE_URL
const sprite = `${assetBase}pixel-oshi.svg`
const stillSprite = `${assetBase}pixel-oshi-still.svg`
const bubbleWidth = 184
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const blend = (from, to, amount) => from + (to - from) * amount

const celSize = 24
const ink = '#292743'
const sweater = '#89b4fa'
const knitShade = '#6377b9'
const denim = '#576489'
const denimShade = '#404863'
const skin = '#f5e0dc'
const poses = [
  { backLeg: [[10, 12], [9, 17], [9, 21]], frontLeg: [[13, 12], [14, 17], [14, 21]], backArm: [[7, 4], [5, 8], [6, 12]], frontArm: [[16, 4], [18, 8], [17, 12]] },
  { backLeg: [[11, 12], [17, 13], [17, 18]], frontLeg: [[12, 13], [19, 15], [20, 20]], backArm: [[7, 4], [5, 9], [8, 11]], frontArm: [[16, 4], [19, 9], [16, 11]], book: true },
  { backLeg: [[10, 12], [7, 16], [4, 19]], frontLeg: [[13, 12], [17, 16], [20, 20]], backArm: [[7, 4], [10, 7], [13, 5]], frontArm: [[16, 4], [13, 8], [9, 8]] },
  { backLeg: [[10, 12], [7, 16], [5, 18]], frontLeg: [[13, 12], [15, 17], [17, 21]], backArm: [[7, 4], [10, 8], [13, 6]], frontArm: [[16, 4], [14, 8], [12, 9]] },
  { backLeg: [[10, 12], [11, 17], [8, 19]], frontLeg: [[13, 12], [13, 17], [12, 21]], backArm: [[7, 4], [8, 8], [10, 8]], frontArm: [[16, 4], [16, 8], [17, 7]] },
  { backLeg: [[10, 12], [14, 16], [17, 20]], frontLeg: [[13, 12], [9, 16], [6, 18]], backArm: [[7, 4], [6, 8], [8, 9]], frontArm: [[16, 4], [18, 8], [21, 6]] },
  { backLeg: [[10, 12], [13, 17], [15, 21]], frontLeg: [[13, 12], [10, 16], [8, 17]], backArm: [[7, 4], [6, 8], [9, 9]], frontArm: [[16, 4], [18, 8], [20, 6]] },
  { backLeg: [[10, 12], [11, 17], [11, 21]], frontLeg: [[13, 12], [15, 16], [13, 19]], backArm: [[7, 4], [8, 8], [11, 8]], frontArm: [[16, 4], [17, 8], [17, 7]] },
]

function pixelLine(ctx, joints, width, color) {
  ctx.fillStyle = color
  for (let i = 1; i < joints.length; i += 1) {
    const [x, y] = joints[i - 1]
    const [nextX, nextY] = joints[i]
    const steps = Math.max(Math.abs(nextX - x), Math.abs(nextY - y), 1)
    for (let step = 0; step <= steps; step += 1) {
      ctx.fillRect(Math.round(blend(x, nextX, step / steps)) - Math.floor(width / 2),
        Math.round(blend(y, nextY, step / steps)) - Math.floor(width / 2), width, width)
    }
  }
}

function paintLimb(ctx, joints, color, leg) {
  const [x, y] = joints.at(-1)
  pixelLine(ctx, joints, 4, ink)
  pixelLine(ctx, joints, 2, color)
  ctx.fillStyle = ink
  ctx.fillRect(x - 1, y, leg ? 5 : 4, leg ? 3 : 4)
  ctx.fillStyle = leg ? '#d5d8f4' : skin
  ctx.fillRect(x, y + 1, leg ? 3 : 2, leg ? 1 : 2)
}

function paintCel(ctx, pose) {
  paintLimb(ctx, pose.backLeg, denimShade, true)
  paintLimb(ctx, pose.frontLeg, denim, true)
  paintLimb(ctx, pose.backArm, knitShade, false)
  ctx.fillStyle = ink
  ctx.fillRect(6, 1, 12, 10)
  ctx.fillRect(7, 0, 10, 13)
  ctx.fillStyle = knitShade
  ctx.fillRect(7, 2, 10, 9)
  ctx.fillRect(8, 11, 8, 1)
  ctx.fillStyle = sweater
  ctx.fillRect(8, 0, 8, 8)
  ctx.fillRect(9, 8, 6, 2)
  ctx.fillStyle = '#cdd6f4'
  ctx.fillRect(10, 0, 4, 3)
  ctx.fillStyle = '#b9d7ff'
  ctx.fillRect(9, 4, 2, 2)
  paintLimb(ctx, pose.frontArm, sweater, false)

  if (pose.book) {
    ctx.fillStyle = ink
    ctx.fillRect(6, 7, 12, 7)
    ctx.fillStyle = '#f8deba'
    ctx.fillRect(7, 7, 4, 5)
    ctx.fillRect(13, 7, 4, 5)
    ctx.fillRect(11, 8, 2, 5)
    ctx.fillStyle = '#b18da5'
    ctx.fillRect(11, 8, 1, 5)
    ctx.fillRect(8, 9, 2, 1)
    ctx.fillRect(14, 9, 2, 1)
    ctx.fillStyle = skin
    ctx.fillRect(6, 10, 2, 2)
    ctx.fillRect(16, 10, 2, 2)
  }
}

function PixelFigure({ still = false }) {
  const atlas = useRef(null)
  useEffect(() => {
    const ctx = atlas.current.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, celSize * poses.length, celSize)
    poses.forEach((pose, index) => {
      ctx.save()
      ctx.translate(index * celSize, 0)
      paintCel(ctx, pose)
      ctx.restore()
    })
  }, [])

  return (
    <span className="mascot-figure" aria-hidden="true">
      <img className="mascot-head" src={still ? stillSprite : sprite} alt="" width="176" height="170" />
      <span className="mascot-body">
        <canvas className="mascot-cels" ref={atlas} width={celSize * poses.length} height={celSize} />
      </span>
    </span>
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
  const [speech, setSpeech] = useState('')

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
    let dismissTimer = 0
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
      window.clearTimeout(dismissTimer)
      setSpeech('')
      if (reduceMotion.matches) return
      idleTimer = window.setTimeout(() => {
        setSpeech(remarks[target.section])
        dismissTimer = window.setTimeout(() => setSpeech(''), 6500)
      }, 900)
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
      window.clearTimeout(dismissTimer)
    }
  }, [resting])

  useEffect(() => () => window.clearTimeout(jump.current), [])

  function greet() {
    setReaction(true)
    window.clearTimeout(jump.current)
    jump.current = window.setTimeout(() => setReaction(false), 680)
  }

  return (
    <>
      <span className="mascot-static"><PixelFigure still /></span>
      <div className="mascot" ref={character} data-jump={reaction} hidden={resting}>
        {speech && <p className="mascot-speech" aria-hidden="true">{speech}</p>}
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
