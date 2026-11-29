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
  cover?: { src: string; alt: string; focus?: string }
}

export const projects: Project[] = [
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
    cover: { src: '/covers/nextstop.jpg', alt: 'Next Stop title screen: a capybara app icon, the name 下一站, and a pixel-art town with a player and a capybara on the path' },
  },
  {
    index: '[ 001 ] · sep_2026',
    title: 'EXCA-Scan',
    tags: ['Hardware', 'ESP32', 'Imitation learning', 'Physical Intelligence'],
    desc: 'An RC excavator put under learned control at the act-athon physical AI hackathon: the bucket swapped for a camera, the stock transmitter driven by an ESP32, and a fine-tuned robot policy moving the arm around objects to scan them into to-scale CAD.',
    proof:
      'The toy transmitter had no digital interface, so I drove it in hardware — digital potentiometers on the joystick lines, MOSFET switches on the buttons — then fine-tuned a Physical Intelligence model on my own teleoperated demonstrations.',
    links: [],
    caseStudy: '/projects/excascan',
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
    cover: { src: '/covers/buzzbuddy.jpg', alt: 'Three BuzzBuddy app screens: start test, reaction-time game, and impairment verdict' },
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
    cover: { src: '/photos/asme-cadathon.jpg', alt: 'Justin and a teammate holding up ASME CADathon award gears' },
  },
  {
    index: '[ 004 ] · jul_2026',
    title: 'BlastRadius',
    tags: ['Agentic AI', 'Jac · fullstack', 'Graph traversal', 'Static analysis'],
    desc: 'Agentic code-risk analyst: point it at a real repository, click a function you’re about to change, and a graph walker computes exactly what’s downstream — then an LLM agent explains the risk, grounded in the real source. Built for JacHacks SF 2026.',
    proof:
      'Every claim in the UI is labeled by source: affected functions and suggested tests are computed from real call-graph traversal, while the risk narrative and severity are AI-generated — the agent reads real source via a tool call before it answers.',
    links: [{ label: 'Code ↗', href: 'https://github.com/KangJustin/blastradius' }],
    caseStudy: '/projects/blastradius',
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
    cover: { src: '/photos/flux-glasses.jpg', alt: 'Justin wearing Meta Ray-Ban glasses, tapping the frame to give a voice command', focus: '50% 35%' },
  },
  {
    index: '[ 007 ] · aug_2026',
    title: 'Exoplanet Transit',
    tags: ['Astrophysics', 'Python · lightkurve', 'Signal Processing', 'Kepler data'],
    desc: 'Kepler photometry pipeline that detects, characterizes, and stress-tests a real exoplanet transit signal — built with a 7-person team for Astron 9 (Introduction to Python for Astrophysics).',
    proof:
      'A Box Least Squares periodogram recovers a 3.52-day period at power ≈570 against a ≈10–50 noise floor, matching the published orbital period of Kepler-8b — an independently confirmed exoplanet, recovered from raw NASA brightness data alone.',
    links: [{ label: 'Writeup ↗', href: '/exoplanet-transit-writeup.pdf' }],
    caseStudy: '/projects/exoplanet',
  },
]
