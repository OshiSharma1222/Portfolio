export const github = 'https://github.com/OshiSharma1222'
export const email = 'oshisharma2609@gmail.com'
export const socials = [
  ['GitHub', github],
  ['LinkedIn', 'https://www.linkedin.com/in/oshi-sharma-9491b7292'],
  ['X', 'https://x.com/oshisharma1222'],
  ['LeetCode', 'https://leetcode.com/u/Oshi_sharma1222'],
]

export const projects = [
  {
    name: 'Recovery Ledger', repo: 'Recovery-ledger', kind: 'Payment recovery engine', glyph: '₹', accent: 'mint',
    summary: 'A decision engine for failed recurring payments and chargebacks. It classifies why a payment failed and decides which cases are worth retrying.',
    detail: 'In a seeded simulation, the policy recovered 36.9% more revenue with 30.5% fewer retries than a fixed day 1/3/5 schedule.',
    stack: ['TypeScript', 'Next.js', 'SQLite'],
  },
  {
    name: 'Delphy', repo: 'Delphy', kind: 'Real-time voice agent', glyph: '≋', accent: 'lavender',
    summary: 'A voice conversation that challenges what you believe by asking follow-up questions in real time.',
    stack: ['Next.js', 'Agora', 'Deepgram', 'MiniMax'],
  },
  {
    name: 'MuseMate', repo: 'MuseMate', kind: 'Offline museum guide', glyph: '◈', accent: 'amber',
    summary: 'An offline museum guide prototype built around NFC taps and multilingual audio, with a local server for narration and questions.',
    stack: ['FastAPI', 'SQLite', 'React'],
  },
  {
    name: 'Offroad Terrain Segmentation', repo: 'Semantic_Segmentation', kind: 'Computer vision', glyph: '▧', accent: 'blue',
    summary: 'A U-Net trained to distinguish ten types of off-road terrain, using weighted losses and augmentation to address class imbalance.',
    stack: ['Python', 'PyTorch', 'U-Net'],
  },
  {
    name: 'Wallup', repo: 'Wallup', kind: 'Desktop to-do list', glyph: '▤', accent: 'rose',
    summary: 'A to-do list that lives right on the Windows desktop. Tasks are small glass chips you can move, check off, or set an alarm on.',
    stack: ['C#', '.NET', 'WPF'],
  },
]

export const experience = [
  {
    name: 'Kortexity Ltd', role: 'Software Engineer Intern', date: 'Jul 2026 – Present',
    detail: 'Train and benchmark DINOv3 and CNN vision models. Build Python REST APIs and manage database schemas and migrations with SQLAlchemy and Alembic. Integrate RTK rover positioning data into the platform.',
  },
  {
    name: 'Baihub', role: 'Full Stack Developer Intern', date: 'Jan – Aug 2026',
    detail: 'Integrated payment checkout in Next.js, rebuilt core React Native screens and navigation, added tools for the operations team, and built real-time notifications with Firebase.',
  },
  {
    name: 'Projection', role: 'Freelance Web Developer', date: 'Jun – Jul 2025',
    detail: 'Built course modules, video integration, and progress dashboards for a responsive education platform.',
  },
]

export const contributions = [
  { name: 'Jitsi Meet', detail: 'Fixed localization and screen reader labels across three merged pull requests.', repo: 'jitsi/jitsi-meet', pulls: [17859, 17881, 18401] },
  { name: 'Accord Project', detail: 'Proposed a fix for Gemini model discovery in Template Playground and added unit tests.', repo: 'accordproject/template-playground', pulls: [991] },
  { name: 'OpenStreetMap iD', detail: 'Proposed a language field validation fix so multilingual place names aren’t lost as people type.', repo: 'openstreetmap/iD', pulls: [13275] },
]
