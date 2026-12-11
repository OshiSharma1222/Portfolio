// Pixel Oshi: every pose is drawn on one 28×38 grid, so the head, body and limbs share a pixel size.
// Each part is its own layer with a 1px ink outline, which keeps overlapping limbs readable.

export const CEL_WIDTH = 28
export const CEL_HEIGHT = 38
export const CEL_COUNT = 8 // 0 idle, 1 reading, 2–7 run cycle
export const FACE_COUNT = 3 // atlas rows: eyes open, blink, happy

const ink = '#211b35'
const colors = {
  H: '#c3a8fb', h: '#9b80e6', L: '#ece3ff', // hair
  S: '#fde4da', s: '#efc2b5', // skin
  E: '#2b2045', W: '#ffffff', B: '#f7a6bb', M: '#c4577a', // face
  C: '#f9e2af', // hair clip
  K: '#f7f4ff', J: '#89b4fa', j: '#5f85d8', // collar, sweater
  D: '#4c4f86', d: '#383a69', // skirt
  T: '#f7f4ff', O: '#5b3f73', // socks, shoes
  P: '#f5a97f', p: '#d9805a', Q: '#fff1e0', // book
}

const head = [
  '............................',
  '..........HHHHHHHH..........',
  '.......HHHHHHHHHHHHHH.......',
  '.....HHHLLLHHHHHHHHHHHH.....',
  '....HHHLLHHHHHHHHHHHHHHH....',
  '....HHHHHHHHHHHHHHHCCHHH....',
  '...HHHHHHHHHHHHHHHHCCHHHH...',
  '...HHHHHHHHHHHHHHHHHHHHHH...',
  '...HHHHhHHHHHhHHHHHhHHHHH...',
  '...HHHHhHSHHhSSHhHSHhHHHH...',
  '...HHhSSSSSSSSSSSSSSSShHH...',
  '...HHhSSSEWSSSSSSEWSSShHH...',
  '...HHhSSSEESSSSSSEESSShHH...',
  '...HHhSSSEESSSSSSEESSShHH...',
  '...HHhSSBBSSSMMSSSBBSShHH...',
  '...hHHhSSSSSSSSSSSSSShHHh...',
  '...hHHh..SSSSSSSSSS..hHHh...',
  '....hhh..............hhh....',
]

const faces = [
  {},
  { 11: ['SS', 'SS'], 12: ['EE', 'EE'], 13: ['SS', 'SS'] },
  { 11: ['SES', 'SES'], 12: ['ESE', 'ESE'], 13: ['SSS', 'SSS'], 15: 'MM' },
]

const body = [
  [17, 12, 'SSSS'],
  [18, 9, 'JKKKssKKKJ'],
  [19, 9, 'JJKKJJKKJJ'],
  [20, 9, 'JJJJJJJJJj'],
  [21, 9, 'JJJJJJJJJj'],
  [22, 9, 'JJJJJJJJjj'],
  [23, 9, 'JJJJJJJJjj'],
  [24, 9, 'jjjjjjjjjj'],
  [25, 9, 'DDDDDDDDDD'],
  [26, 8, 'DDdDDDdDDDdD'],
  [27, 8, 'DDdDDDdDDDdD'],
  [28, 7, 'DDDdDDDdDDDdDD'],
]

const book = [
  [20, 10, 'pPPPPPPP'],
  [21, 10, 'pPPPPPPP'],
  [22, 10, 'pPQQQQPP'],
  [23, 10, 'pPPPPPPP'],
  [24, 10, 'pPPPPPPP'],
  [25, 10, 'pPPPPPPP'],
]

function headRows(face) {
  const rows = [...head]
  for (const [y, change] of Object.entries(faces[face])) {
    const [left, right] = Array.isArray(change) ? change : [change]
    const row = rows[y].split('')
    if (right) {
      const start = left.length === 3 ? 8 : 9
      row.splice(start, left.length, ...left)
      row.splice(start + (left.length === 3 ? 9 : 8), right.length, ...right)
    } else {
      row.splice(13, left.length, ...left)
    }
    rows[y] = row.join('')
  }
  return rows
}

const layer = () => new Map()
const key = (x, y) => `${x},${y}`

function put(target, x, y, color) {
  x = Math.round(x)
  y = Math.round(y)
  if (x >= 0 && x < CEL_WIDTH && y >= 0 && y < CEL_HEIGHT) target.set(key(x, y), color)
}

function stampRows(target, rows, dy) {
  rows.forEach((row, y) => [...row].forEach((code, x) => code !== '.' && put(target, x, y + dy, colors[code])))
}

function stampRuns(target, runs, dy) {
  for (const [y, x, run] of runs) [...run].forEach((code, i) => put(target, x + i, y + dy, colors[code]))
}

function stroke(target, joints, color) {
  for (let i = 1; i < joints.length; i += 1) {
    const [x, y] = joints[i - 1]
    const [nextX, nextY] = joints[i]
    const steps = Math.max(Math.abs(nextX - x), Math.abs(nextY - y), 1)
    for (let step = 0; step <= steps * 2; step += 1) {
      const px = Math.round(x + (nextX - x) * step / (steps * 2))
      const py = Math.round(y + (nextY - y) * step / (steps * 2))
      put(target, px - 1, py, color)
      put(target, px, py, color)
    }
  }
}

function legJoints([x, y], thigh, bend) {
  const knee = [x + 4 * Math.sin(thigh), y + 4 * Math.cos(thigh)]
  return [[x, y], knee, [knee[0] + 4 * Math.sin(thigh - bend), knee[1] + 4 * Math.cos(thigh - bend)]]
}

function armJoints([x, y], upper, elbow) {
  const mid = [x + 3 * Math.sin(upper), y + 3 * Math.cos(upper)]
  return [[x, y], mid, [mid[0] + 3 * Math.sin(upper + elbow), mid[1] + 3 * Math.cos(upper + elbow)]]
}

function legLayer(joints, skin) {
  const target = layer()
  const [ax, ay] = joints[2].map(Math.round)
  stroke(target, joints, skin)
  stroke(target, [[ax, ay - 2], [ax, ay - 1]], colors.T)
  for (let x = ax - 1; x <= ax + 1; x += 1) put(target, x, ay, colors.O)
  for (let x = ax - 1; x <= ax + 2; x += 1) put(target, x, ay + 1, colors.O)
  return target
}

function armLayer(joints, sleeve, hand = true) {
  const target = layer()
  const [hx, hy] = joints[2].map(Math.round)
  stroke(target, joints, sleeve)
  if (hand) for (const [x, y] of [[hx - 1, hy], [hx, hy], [hx - 1, hy + 1], [hx, hy + 1]]) put(target, x, y, colors.S)
  return target
}

function handLayer(points) {
  const target = layer()
  for (const [x, y] of points) {
    put(target, x, y, colors.S)
    put(target, x + 1, y, colors.S)
    put(target, x, y + 1, colors.S)
    put(target, x + 1, y + 1, colors.S)
  }
  return target
}

// One leg's stride, as [knee, ankle] offsets from the hip. The other leg runs half a cycle behind.
const runStride = [
  [[3, 3], [4, 7]], // reach forward
  [[1, 4], [1, 7]], // land under the body
  [[-1, 4], [-2, 7]], // push back
  [[-2, 3], [-4, 5]], // toe off
  [[0, 3], [-3, 4]], // kick up behind
  [[3, 2], [2, 6]], // knee swings through
]
const armSwing = [-1, -0.5, 0.5, 1, 0.5, -0.5]

function pose(cel) {
  const backHip = [12, 27]
  const frontHip = [15, 27]
  const backShoulder = [8, 19]
  const frontShoulder = [20, 19]

  if (cel === 0) {
    return {
      dy: 0,
      backLeg: legJoints(backHip, -0.1, 0),
      frontLeg: legJoints(frontHip, 0.1, 0),
      backArm: armJoints(backShoulder, -0.12, 0.12),
      frontArm: armJoints(frontShoulder, 0.12, -0.12),
    }
  }
  if (cel === 1) {
    return {
      dy: 0,
      // Sitting on the moon: legs dangle a little shorter, arms hold the book up.
      backLeg: [backHip, [11, 29], [11, 32]],
      frontLeg: [frontHip, [16, 29], [16, 32]],
      backArm: armJoints(backShoulder, 0, 0.4),
      frontArm: armJoints(frontShoulder, 0, -0.4),
      reading: true,
    }
  }
  const frame = cel - 2
  const bob = frame % 3 === 1 ? 1 : 0
  const step = (hip, offset) => {
    const [knee, ankle] = runStride[(frame + offset) % 6]
    return [[hip[0], hip[1] + bob], [hip[0] + knee[0], hip[1] + knee[1] + bob], [hip[0] + ankle[0], hip[1] + ankle[1] + bob]]
  }
  const swing = armSwing[frame]
  return {
    dy: bob,
    backLeg: step(backHip, 3),
    frontLeg: step(frontHip, 0),
    backArm: armJoints([backShoulder[0], backShoulder[1] + bob], -0.55 * swing, 0.85),
    frontArm: armJoints([frontShoulder[0], frontShoulder[1] + bob], 0.55 * swing, 0.85),
    backArmBehind: true,
  }
}

function composite(layers) {
  const out = layer()
  for (const part of layers) {
    for (const cell of part.keys()) {
      const [x, y] = cell.split(',').map(Number)
      for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
        if (!part.has(key(nx, ny))) put(out, nx, ny, ink)
      }
    }
    for (const [cell, color] of part) out.set(cell, color)
  }
  return out
}

export function celPixels(cel, face = 0) {
  const p = pose(cel)
  const torso = layer()
  stampRuns(torso, body, p.dy)
  const face_ = layer()
  stampRows(face_, headRows(face), p.dy)
  const backLeg = legLayer(p.backLeg, colors.s)
  const frontLeg = legLayer(p.frontLeg, colors.S)

  if (p.reading) {
    const cover = layer()
    stampRuns(cover, book, p.dy)
    return composite([backLeg, frontLeg, torso, face_,
      armLayer(p.backArm, colors.J, false), armLayer(p.frontArm, colors.J, false), cover,
      handLayer([[8, 22], [18, 22]])])
  }
  const backArm = armLayer(p.backArm, colors.j)
  const frontArm = armLayer(p.frontArm, colors.J)
  return composite(p.backArmBehind
    ? [backArm, backLeg, frontLeg, torso, face_, frontArm]
    : [backLeg, frontLeg, torso, face_, backArm, frontArm])
}

export function paintAtlas(ctx) {
  ctx.clearRect(0, 0, CEL_WIDTH * CEL_COUNT, CEL_HEIGHT * FACE_COUNT)
  for (let face = 0; face < FACE_COUNT; face += 1) {
    for (let cel = 0; cel < CEL_COUNT; cel += 1) {
      for (const [cell, color] of celPixels(cel, face)) {
        const [x, y] = cell.split(',').map(Number)
        ctx.fillStyle = color
        ctx.fillRect(cel * CEL_WIDTH + x, face * CEL_HEIGHT + y, 1, 1)
      }
    }
  }
}
