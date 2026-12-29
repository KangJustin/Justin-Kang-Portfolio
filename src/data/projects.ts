export interface ProjectLink {
  label: string
  href: string
  primary?: boolean
}

export interface Project {
  index: string // e.g. '[ 001 ] · jun_2026'
  title: string
  tags: string[]
  desc: string
  proof: string
  // Only real URLs — add 'Demo ↗' / 'Writeup ↗' entries when they exist.
  links: ProjectLink[]
  // Route of the full case-study page (e.g. '/projects/urbanpilot').
  caseStudy?: string
  // Picture on the Projects gallery card. Projects without one show a
  // plain tile with the project name. focus = CSS object-position.
  // video = silent loop that plays over the picture while it is on screen.
  // mat = show the whole picture on this color instead of filling the frame.
  cover?: { src: string; alt: string; focus?: string; video?: string; mat?: string }
  // Shopfront tile. width is out of 24: keep each row adding up to 24, or
  // leave it out and the row stretches to fit.
  // place = the red ribbon, only if it won one. text = the description under
  // the shop, link = what follows it. line = the short version under "More
  // projects". Name the hackathon only if it won a place there.
  tile?: { width?: number; tall?: boolean; place?: '1st' | '2nd' | '3rd'; text: string; link?: { label: string; href: string }; line: string; focus?: string }
}

export const projects: Project[] = [
  {
    index: '[ 009 ] · dec_2026',
    title: 'Stair Master',
    tags: ['Humanoid RL', 'Unitree G1', 'PPO', 'MuJoCo'],
    desc: 'A simulated Unitree G1 humanoid that climbs a phone scan of real house stairs: all 11 steps in 100 of 100 simulated tries. 1st place, Humanoids track, RoboHouse Hack in Menlo Park (Dec 2026).',
    proof: 'Trained with 16,384 robots at once on one H100, with shoves, sensor errors and motor delay; retrained for NVIDIA GEAR-SONIC’s input format and exported to ONNX.',
    links: [],
    caseStudy: '/projects/stairmaster',
    tile: {
      width: 15, tall: true, place: '1st',
      text: 'A simulated Unitree G1 humanoid climbs a phone scan of real house stairs, all 11 steps in 100 of 100 simulated tries. 1st place, Humanoids track, RoboHouse Hack 2026.',
      line: 'Humanoids track, RoboHouse Hack', focus: '50% 75%',
    },
    cover: { src: '/covers/stairmaster.jpg', alt: 'Simulated Unitree G1 on the landing of a phone-scanned staircase, rendered in Unity', video: '/covers/stairmaster.mp4' },
  },
  {
    index: '[ 008 ] · nov_2026',
    title: 'Next Stop',
    tags: ['iOS game', 'Mandarin (HSK)', 'SpriteKit + SwiftUI', 'Convex'],
    desc: 'A cozy iOS game for learning Mandarin by living it: a dragon drops you in a small river town where nobody speaks English, and every word you learn comes from the official HSK exam list. 3rd place at the YC Consumer Mobile Hackathon in San Francisco (Nov 2026).',
    proof: '3rd place, YC Consumer Mobile Hackathon, San Francisco, Nov 2026.',
    links: [
      { label: 'Demo ↗', href: 'https://www.youtube.com/watch?v=3-hNwCkZ_oY' },
      { label: 'Vibe Apps ↗', href: 'https://vibeapps.dev/s/next-stop' },
    ],
    caseStudy: '/projects/nextstop',
    tile: {
      width: 9, tall: true, place: '3rd',
      text: 'A cozy iOS game for learning Mandarin by living in a small river town. 3rd place, YC Consumer Mobile Hackathon 2026. On the App Store as Next Stop: Learn Chinese.',
      line: 'YC Consumer Mobile Hackathon',
    },
    cover: { src: '/covers/nextstop-demo.jpg', alt: 'Two phones running Next Stop: walking through the river town to meet the guide, and answering a local in Mandarin', video: '/covers/nextstop.mp4', mat: '#f3dfb4' },
  },
  {
    index: '[ 001 ] · sep_2026',
    title: 'EXCA-Scan',
    tags: ['Hardware', 'ESP32', 'Imitation learning', 'Physical Intelligence'],
    desc: 'An RC excavator put under learned control at the act-athon physical AI hackathon: the bucket swapped for a camera, the stock transmitter driven by an ESP32, and a fine-tuned robot policy moving the arm around objects to scan them into to-scale CAD.',
    proof:
      'The toy transmitter had no digital interface, so I wired an ESP32 straight to its circuit board, then fine-tuned a Physical Intelligence model on my own teleoperated demonstrations.',
    links: [{ label: 'Code ↗', href: 'https://github.com/KangJustin/rc-excavator-scanner' }],
    caseStudy: '/projects/excascan',
    tile: {
      width: 7,
      text: 'An RC excavator with a camera for a bucket. It photographs an object from every side and turns it into CAD.',
      link: { label: 'Code', href: 'https://github.com/KangJustin/rc-excavator-scanner' },
      line: 'RC excavator', focus: '50% 50%',
    },
    cover: { src: '/covers/excascan.jpg', alt: 'Yellow RC excavator with a camera in place of its bucket, next to its breadboard controller', video: '/covers/excascan.mp4' },
  },
  {
    index: '[ 010 ] · dec_2026',
    title: 'Oxford Driving School',
    tags: ['Full-stack', 'Astro · TypeScript', 'Cloudflare Workers', 'SQLite (D1)'],
    desc: 'The website and booking system for my family’s driving school in Los Angeles, live with real students. They pick an open lesson time and book it online; the office runs everything from a private admin.',
    proof:
      'Two students can’t book the same time, openings follow the instructors’ Google Calendars, and changes are previewed with separate test data before they go live.',
    links: [{ label: 'Live site ↗', href: 'https://www.gotoxford.com' }],
    caseStudy: '/projects/oxford',
    tile: {
      width: 9,
      text: 'The website, booking system and private office admin for my family’s driving school, live with real students.',
      link: { label: 'Live site', href: 'https://www.gotoxford.com' },
      line: 'Live booking site', focus: '94% 0%',
    },
    cover: { src: '/covers/oxford.jpg', alt: 'Oxford Driving School home page, with the next open lesson times under a photo of a student driver', focus: '50% 0%' },
  },
  {
    index: '[ 002 ] · jul_2026',
    title: 'BuzzBuddy',
    tags: ['Agentic AI', 'iOS · SwiftUI', 'FastAPI', 'Personal baseline'],
    desc: 'iOS app that estimates impairment by measuring deviation from your own sober baseline — reaction time, balance, memory — using an agentic AI examiner, not a BAC guess. 3rd place, AI for Social Good: Hack with MLH & DigitalOcean (Jul 2026).',
    proof:
      'Tool-calling loop grounds every verdict in specific test results: retrieves baseline, requests targeted tests, analyzes deviation, and updates a confidence score.',
    links: [
      { label: 'Code ↗', href: 'https://github.com/julianshekhtmeyster/buzzbuddy' },
      { label: 'Devpost ↗', href: 'https://devpost.com/software/buzzbuddy-ivr0ty' },
    ],
    caseStudy: '/projects/buzzbuddy',
    tile: {
      width: 8, place: '3rd',
      text: 'An iOS check-in that compares your reaction time, balance and memory with your own sober baseline. 3rd place, AI for Social Good, MLH × DigitalOcean 2026.',
      link: { label: 'Code', href: 'https://github.com/KangJustin/buzzbuddy' },
      line: 'MLH × DigitalOcean', focus: '50% 45%',
    },
    cover: { src: '/covers/buzzbuddy-demo.jpg', alt: 'Three phones running BuzzBuddy’s reaction, memory and balance tests', video: '/covers/buzzbuddy.mp4', mat: '#4a6ed6' },
  },
  {
    index: '[ 003 ] · apr_2025',
    title: 'Skyline Transport',
    tags: ['CAD', 'Trade-off analysis', 'ISO 14644'],
    desc: 'Modular overhead gantry and cart system for semiconductor cleanroom material handling, co-designed to ISO 14644 standards. 2nd place, ASME UC Berkeley CADathon Spring 2025.',
    proof:
      'Trade-off analysis across layout alternatives; materials selected within a $2,300 BOM to meet cleanroom and conveyance requirements.',
    links: [{ label: 'Writeup ↗', href: '/skyline-transport-writeup.pdf' }],
    caseStudy: '/projects/skyline',
    tile: {
      width: 8, place: '2nd',
      text: 'An overhead gantry and cart that move material around a semiconductor cleanroom. 2nd place, ASME CADathon 2025.',
      link: { label: 'Write-up', href: '/skyline-transport-writeup.pdf' },
      line: 'ASME CADathon',
    },
    cover: { src: '/covers/skyline.jpg', alt: 'CAD render of the overhead gantry: a stepper-driven carriage on a black T-slot rail holding a stack of perforated storage trays' },
  },
  {
    index: '[ 005 ] · jun_2026',
    title: 'UrbanPilot',
    tags: ['Multi-agent AI', 'React · Node.js', 'Data pipelines', 'Public datasets'],
    desc: 'Multi-agent AI system that runs parallel scenario analyses — climate, housing, accessibility, urban design — for any real address.',
    proof:
      'Integrates + cleans 6 data sources: Census ACS, FEMA NFHL, Open-Meteo, 511 GTFS transit, NLCD tree canopy, and Google Maps. Supports multi-variable sensitivity analysis across planning dimensions.',
    links: [
      { label: 'Code ↗', href: 'https://github.com/KangJustin/urbanpilot' },
      { label: 'Devpost ↗', href: 'https://devpost.com/software/urbanpilot' },
    ],
    caseStudy: '/projects/urbanpilot',
    tile: {
      width: 9,
      text: 'AI agents that show what a real address could be like in 2040 and 2075.',
      link: { label: 'Code', href: 'https://github.com/KangJustin/urbanpilot' },
      line: 'AI agents for city planning', focus: '20% 50%',
    },
    cover: { src: '/covers/urbanpilot.jpg', alt: 'A Berkeley street today, wiping to UrbanPilot’s AI-generated view of a street in 2040', video: '/covers/urbanpilot.mp4' },
  },
  {
    index: '[ 006 ] · apr_2026',
    title: 'Flux',
    tags: ['Voice AI', 'Gemini', 'Workflow JSON', '12+ integrations'],
    desc: 'Voice-first automation platform on Meta Ray-Ban glasses — one spoken command triggers multi-step workflows across 12+ services, including Gmail, Slack, Notion, and Fetch.ai Agentverse. Built as BarelyAtWork at LA Hacks 2026, in a team of four over 36 hours.',
    proof:
      'Constrained Gemini pipeline with a validate → repair loop converts voice transcripts into structured workflow JSON and eliminates invalid parameters.',
    links: [
      { label: 'Code ↗', href: 'https://github.com/trigtbh/lahacks-26' },
      { label: 'Devpost ↗', href: 'https://devpost.com/software/idlemaxing' },
    ],
    caseStudy: '/projects/flux',
    tile: {
      width: 7,
      text: 'A voice agent for Ray-Ban glasses. One spoken command runs a whole workflow across apps like Gmail, Slack and Notion.',
      link: { label: 'Code', href: 'https://github.com/trigtbh/lahacks-26' },
      line: 'Voice agent for Ray-Ban glasses', focus: '50% 30%',
    },
    cover: { src: '/photos/flux-glasses.jpg', alt: 'Justin wearing Meta Ray-Ban glasses, tapping the frame to give a voice command', focus: '50% 35%' },
  },
]
