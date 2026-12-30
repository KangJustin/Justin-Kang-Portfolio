// Content for the project case-study pages (/projects/<slug>). Every
// field is optional in the page template; see components/simple/CasePage.tsx.

export interface CsSpec {
  label: string
  value: string
  link?: { label: string; href: string } // shown after the value
}

export interface CsStage {
  num: string
  tag: string
  title: string
  body: string
}

// ---------- Stair Master ----------
// Every number here is from simulation (see the repo's SUBMISSION.md).

export const stairmaster = {
  date: 'dec_2026',
  tags: ['Humanoid RL', 'Unitree G1', 'PPO', 'MuJoCo'],
  event: 'RoboHouse Hack, Menlo Park, powered by Ultimate Bots',
  desc: 'We scanned a real house staircase with a phone, turned it into a physics simulation, and trained a Unitree G1 humanoid to climb it. In simulation it climbs all 11 steps in 100 of 100 tries, and the first three, then stops and stands on the landing, in 100 of 100 too.',
  role: 'The scanned-stair simulation, training the climbing policy, and the controller for the testing lab',
  specs: [
    { label: 'Prize', value: '10 hours on the real humanoid' },
    { label: 'Robot', value: 'Unitree G1 in simulation: one network moves all 29 joints, 50 times a second' },
    { label: 'Stairs', value: '11 steps, 14.7 to 24.9 cm tall, 1.09 m wall to wall, a landing after step 3' },
    { label: 'Stack', value: 'Python, PyTorch, PPO, MuJoCo Warp, Kinema (Unity), ONNX' },
  ] as CsSpec[],
  pipeline: [
    { title: 'Scan', img: { src: '/projects/stairmaster/scan.webp', alt: 'The phone scan of the staircase: a wall, eleven steps and a wooden landing, rendered in Unity' }, body: 'A phone scan of the stairs in a house. We measured every step from the mesh.' },
    { title: 'Rebuild', img: { src: '/projects/stairmaster/shapes.webp', alt: 'The same staircase rebuilt from plain grey boxes for the physics engine' }, body: 'Solid boxes fitted to the scan, so the physics sees clean edges. The scan ends just past step 11, so the platform at the top is ours.' },
    { title: 'Practice', img: { src: '/projects/stairmaster/practice.webp', alt: 'Robots on rows of orange practice staircases of different heights' }, body: 'Flat ground first, then practice steps up to 20 cm, then the house stairs at 60%, 80% and 100% of their real height.' },
    { title: 'Toughen', body: 'Shoves every few seconds, wrong sensor readings, late motors, and robots of different weight and friction. The stock ankles were stronger than the real ones (50 vs 35 N·m), so we fixed them to match Unitree’s published numbers.' },
    { title: 'Move like a person', body: 'Arm and waist motion comes from recorded human walking (LAFAN1). A motion prior rewards a human-like gait while the network learns the balance and the stepping.' },
    { title: 'Hand off', body: 'Retrained for the testing lab’s input format (NVIDIA GEAR-SONIC) and exported to ONNX. Without seeing the stairs, it climbed them in 98 of 100 tries in our MuJoCo test.' },
  ],
  results: [
    { test: 'The 3 wooden steps, then stop on the landing', before: 90, after: 100 },
    { test: 'Same, with shoves, sensor errors and different robots', before: 3, after: 85 },
    { test: 'All 11 steps', before: 77, after: 100 },
  ],
  smoothness: [
    { label: 'Typical body acceleration', unit: 'm/s²', before: 3.9, after: 1.9 },
    { label: 'Body wobble', unit: 'rad/s', before: 1.4, after: 0.33 },
  ],
  contributions: [
    'Turned the phone scan into the physics scene.',
    'Wrote the climbing task and its practice plan, and taught the robot to stop and stand on the landing.',
    'Trained the policy on Nebius, and added the toughening and the motion prior.',
    'Retrained it for the testing lab in two stages, exported it, and wrote the tests: flat ground, shoves, steps from 6 to 18.5 cm, and the house stairs.',
  ],
}

// ---------- Next Stop ----------

export const nextstop = {
  date: 'nov_2026',
  tags: ['iOS game', 'Mandarin (HSK)', 'SpriteKit + SwiftUI', 'Convex'],
  award: { place: '3rd', event: 'YC Consumer Mobile Hackathon, San Francisco' },
  desc: 'A cozy iOS game for learning Mandarin by living it. A dragon picks you up outside your office and drops you in a small river town where nobody speaks English. A guide teaches you five words, then you use them on the townspeople: listen to Auntie Lin, read the sign on Old Chen’s door, order tea out loud. Every word comes from the HSK list, the official Mandarin proficiency exam, so you work through the curriculum while you play.',
  image: { src: '/projects/nextstop-level.jpg', alt: 'Four game screens: a guide teaching 你好, holding a button to speak to Teacher Wang, picking a reply to Auntie Lin, and a Level 1 clear screen with three stars and ¥35 earned' },
  specs: [
    { label: 'App Store', value: 'Next Stop: Learn Chinese' },
    { label: 'Prize', value: 'An Apple Watch for each of us' },
    { label: 'Game', value: 'SpriteKit for the world, SwiftUI for dialogue and task panels' },
    { label: 'Speech', value: 'Apple Speech framework, scored on device' },
    { label: 'Backend', value: 'Convex: progress, word mastery, quest state' },
    { label: 'NPC memory', value: 'Supermemory: townspeople remember what you got wrong' },
  ] as CsSpec[],
  role: 'Product and design direction, plus the art, economy, dragon ride and level flow in the game',
  contributions: [
    'Set the product idea: people learn languages in the gaps between work, so the game shouldn’t feel like work. Tied it to the HSK curriculum and US–China collaboration for the pitch.',
    'Wrote the learning rules: a wrong answer gets a funny in-character reaction and no penalty, listening scenes don’t give away what’s said, and reading prompts don’t picture the answer.',
    'Directed the art and the game: a card-by-card critique of all 15 flashcards (a heart reads as “love”, not “thank you”), a Chinese dragon instead of an airplane, the capybara as the free starter pet, and Level 1 starting where the dragon lands.',
    'Restyled the game in pixel art: moved the world, characters and UI from code-drawn rectangles to a sprite atlas built by a Python script, and added a pet companion and saved progress.',
    'Built the yuan economy and Auntie Lin’s shop: ¥10 per star and ¥5 on a first clear, spent on pets, hats, scarves, and Hint and Retry tokens, with every price spoken in Mandarin.',
    'Built the dragon ride: a dragon picks you up on a US city street, flies a map of the Pacific cut from Natural Earth data, and lands at the town gate.',
    'Built the level progress bar: a half-finished level resumes at its first unfinished card, replays are marked Review, and the notebook counts words out of the 300 in HSK 1.',
    'Drew 32 pictures in code: all 15 word pictures redrawn on a 32×32 grid, plus scenes for 5 sentence cards and 12 activities.',
    'Wrote a reaction for every wrong answer, added Back buttons everywhere, and fixed bugs: a double tap counting a correct answer twice, and broken grass on wide maps.',
  ],
  breakdown: [
    { num: '01', title: 'Learn', body: 'A guide teaches five words, each with a picture, pinyin and a native voice.' },
    { num: '02', title: 'Use them', body: 'Speak, listen and read with the townspeople. Hold to speak, and the game checks your Mandarin.' },
    { num: '03', title: 'No buzzers', body: 'Get it wrong and the town reacts in character. You just try again.' },
    { num: '04', title: 'Collect', body: 'Earn yuan, adopt a capybara, and fill a notebook with every word you’ve met. Review quests come from what you got wrong.' },
  ],
  links: [
    { label: 'Pitch and demo video', href: 'https://www.youtube.com/watch?v=3-hNwCkZ_oY' },
    { label: 'Vibe Apps', href: 'https://vibeapps.dev/s/next-stop' },
  ],
}

// ---------- Oxford Driving School ----------
// A live family business: keep student information and admin screenshots out of here.

export const oxford = {
  date: 'dec_2026',
  tags: ['Full-stack', 'Astro · TypeScript', 'Cloudflare Workers', 'SQLite (D1)'],
  desc: 'My family runs a driving school in Los Angeles. I replaced its Squarespace site with one that takes the bookings too: students pick an open lesson time, fill in one form and upload their permit, and the office handles the rest from a private admin on a phone or computer.',
  // In pairs, two to a view on a computer: an admin picture, then the website.
  // All 1920 x 1200. The admin ones are from a copy running on my computer with
  // made-up students, never the real admin. Keep it that way. The rest are the
  // live site, taken Dec 28, 2026.
  strip: [
    { src: '/projects/oxford/admin-todo.jpg', alt: 'Admin first page with made-up students: “Four bookings need you. Five lessons today.”, today’s lessons on a timeline by instructor, and three bookings to confirm, each with the reason it was not confirmed automatically', caption: 'Admin: today on a timeline, then what needs a person' },
    { src: '/projects/oxford/home.jpg', alt: 'Home page: Driving School in Los Angeles, with the next three open lessons to tap and book', caption: 'Website: home, with the next open lessons' },
    { src: '/projects/oxford/admin-openings.jpg', alt: 'Openings for the week, a card per day, with open and booked times colored by instructor', caption: 'Admin: open and booked times for the week' },
    { src: '/projects/oxford/openings.jpg', alt: 'Open lesson times for each day, colored by instructor', caption: 'Website: every open time, by instructor' },
    { src: '/projects/oxford/admin-booking.jpg', alt: 'One booking with a made-up student: why it was not confirmed automatically, what to do, and the message ready to send', caption: 'Admin: one booking, with what to do next' },
    { src: '/projects/oxford/phone.jpg', alt: 'Three phones: the home page, the open lesson times, and the registration form', caption: 'Website on a phone: home, open times and the form' },
    { src: '/projects/oxford/admin-schedule.jpg', alt: 'Upcoming lessons by day with made-up students, colored by instructor', caption: 'Admin: upcoming lessons in one list' },
    { src: '/projects/oxford/lessons.jpg', alt: 'Adult lessons page, with a box to check the lesson price by pickup zip code', caption: 'Website: lessons, with prices by pickup zip code' },
    { src: '/projects/oxford/dmv.jpg', alt: 'DMV driving test service page, with prices for each DMV office', caption: 'Website: DMV test service, priced by office' },
    { src: '/projects/oxford/courses.jpg', alt: 'Online courses page: Teen Driver’s Ed and Mature Driver', caption: 'Website: online courses' },
  ],
  stripNote: 'The students in the admin pictures are made up. The code and the real records are private.',
  role: 'Designed and built it with AI coding tools, and maintain it for the family',
  specs: [
    { label: 'Status', value: 'Live at https://www.gotoxford.com/ and taking real bookings' },
    { label: 'Site', value: 'Astro and TypeScript on Cloudflare Workers, plain CSS' },
    { label: 'Data', value: 'D1 (SQLite) for openings and bookings, private storage for uploads' },
    { label: 'Connected to', value: 'Google Calendar, Sheets, Drive and Gmail through Apps Script, and Quo for texting' },
    { label: 'Instagram', value: 'Photos of students who passed their driving test: https://www.instagram.com/oxfordriving_la/' },
  ] as CsSpec[],
  breakdown: [
    { num: '01', title: 'Pick a time', body: 'Open times come from the database. Booking one takes it off the site right away, and if two people try for the same time, only the first gets it.' },
    { num: '02', title: 'Send one form', body: 'Contact details, pickup address and a photo of the permit. The files are checked by what’s inside them, not by their name.' },
    { num: '03', title: 'Confirm', body: 'A straightforward lesson is confirmed by text, email and a calendar event on its own. Anything uncertain waits for a person, with a note saying why.' },
    { num: '04', title: 'Remind', body: 'The day before, students get a text based on a fresh read of the instructors’ calendars, so a lesson that was moved or canceled isn’t announced by mistake.' },
  ],
  // The private side.
  office: {
    intro: 'The private side of the site, where my family runs the school. It works on a computer or as an app on a phone, and only the family can sign in.',
    points: [
      'The first page says how many bookings need a person and shows today’s lessons on a timeline, a row per instructor.',
      'A to-do list of what needs a person: bookings to confirm, students who still need a lesson time, and reminders to send.',
      'Confirmation and reminder messages come already written, so the office only checks them and presses send.',
      'When a booking isn’t confirmed automatically, it says why and what to do next.',
      'One schedule for website bookings and the lessons instructors add to their own calendars.',
      'An activity log of who changed what, with undo for many of the changes.',
    ],
  },
  links: [
    { label: 'Live site', href: 'https://www.gotoxford.com' },
    { label: 'Instagram', href: 'https://www.instagram.com/oxfordriving_la/' },
  ],
}

// ---------- BuzzBuddy ----------

export const buzzbuddy = {
  date: 'jul_2026',
  title: 'BuzzBuddy',
  tags: ['Agentic AI', 'iOS · SwiftUI', 'FastAPI', 'Personal baseline'],
  image: { src: '/projects/buzzbuddy-screens.jpg', alt: 'Four BuzzBuddy app screens: start test, reaction-time game, the examiner’s reasoning, and the impairment verdict', wide: true },
  award: { place: '3rd', track: 'AI for Social Good', event: 'MLH × DigitalOcean AI Hackathon' },
  desc: 'iOS app that estimates impairment by measuring deviation from your own sober baseline — reaction time, balance, memory — using an agentic AI examiner, not a BAC guess.',
  codeUrl: 'https://github.com/julianshekhtmeyster/buzzbuddy',
  devpostUrl: 'https://devpost.com/software/buzzbuddy-ivr0ty',
  proof: {
    safetyNote:
      'Hackathon prototype that detects performance deviation from a personal baseline. It does not determine sobriety or fitness to drive.',
    role: 'Backend + agentic loop; wired the AI-driven flow into the shared iOS app',
  },
  contributions: [
    'Built the FastAPI backend and the agentic tool-calling loop (retrieve_baseline → analyze_deviation → update_confidence → request_test) against DigitalOcean Serverless Inference.',
    'Designed the SQLAlchemy schema and Alembic migrations.',
    "Wired the AI-driven check-in flow into the iOS app's shared state, replacing a local placeholder test shuffle.",
    'Built, then removed before submission: a Twilio SMS designated-driver alert and a secondary agent for read-only driver Q&A.',
    "Tuned the examiner's system prompt (tone, benefit-of-the-doubt calibration on ambiguous evidence).",
    'UI passes on the check-in and verdict screens.',
  ],
  specs: [
    { label: 'Model', value: 'Claude 4.6 Sonnet · tool-calling loop' },
  ] as CsSpec[],
  stages: [
    { num: 'S.01', tag: 'baseline', title: 'Sober Baseline', body: 'User completes reaction, balance, and memory tests while sober to set a personal reference — not a population BAC average.' },
    { num: 'S.02', tag: 'test', title: 'Adaptive Testing', body: 'On check-in, the AI examiner requests specific tests one at a time based on what it still needs to know.' },
    { num: 'S.03', tag: 'analyze', title: 'Deviation Analysis', body: 'Each result is compared against the personal baseline, and a tool-calling loop updates a running confidence score with reasoning attached.' },
    { num: 'S.04', tag: 'verdict', title: 'Final Summary', body: 'The examiner concludes the session with a plain-language summary — it never tells the user it’s "safe to drive."' },
  ] as CsStage[],
}

// ---------- UrbanPilot ----------

export const urbanpilot = {
  date: 'jun_2026',
  title: 'UrbanPilot',
  tags: ['Multi-agent AI', 'React · Node.js', 'Data pipelines', 'Public datasets'],
  desc: 'Multi-agent AI system that runs parallel scenario analyses — climate, housing, accessibility, urban design — for any real address.',
  image: { src: '/projects/urbanpilot/dashboard.jpg', alt: 'UrbanPilot dashboard for Downtown Berkeley: verified current conditions, scenario scores for 2040 and 2075, and an AI-generated 2040 street view' },
  shots: [
    { src: '/projects/urbanpilot/agents.jpg', alt: 'UrbanPilot start screen with a planning goal, a map of Downtown Berkeley, and a list of agents finishing one by one', what: 'Agents working through a planning goal' },
    { src: '/projects/urbanpilot/risks.jpg', alt: 'UrbanPilot results: scenario scores above a list of risks rated high or moderate', what: 'Scenario scores and the risks found' },
    { src: '/projects/urbanpilot/today.jpg', alt: 'UrbanPilot with the target year set to Current, showing a street in Downtown Berkeley', what: 'The same view set to today' },
  ],
  codeUrl: 'https://github.com/KangJustin/urbanpilot',
  devpostUrl: 'https://devpost.com/software/urbanpilot',
  proof: {
    safetyNote:
      'Decision-support prototype. Results depend on public-data coverage, scoring assumptions, geographic availability, and source freshness.',
    role: 'Primary author: React/Leaflet frontend, Node/Express backend, Claude multi-agent coordinator, Midjourney vision integration',
  },
  contributions: [
    'Built the React (Create React App + Tailwind + Leaflet) frontend and the Node/Express backend.',
    'Built the Claude multi-agent coordinator orchestrating the climate, accessibility, housing, urban-design, and vision agents in parallel.',
    'Integrated Midjourney (via MCP) for 2040/2075 scenario visualization, grounded in a real Street View or satellite photo of the site.',
    'Authored the prompt-compression benchmarking: a hand-written compact-encoding layer plus a the-token-company integration, measured against real Anthropic API calls.',
    'Imported and substantially rebuilt an earlier hackathon prototype (GreenPlanner, HackMIT) into UrbanPilot.',
    "Teammate kdai05 built the verified-data grounding integrations for each specialist agent (Census ACS, FEMA, Open-Meteo, 511 GTFS, NLCD) and grounded the Ask-AI assistant and vision scenarios.",
  ],
  evidence: [
    'Prompt-compression benchmark against real Anthropic API calls (no estimates): the hand-written compact encoding cut input tokens by 27.8% (Housing agent, 1,155→834), 35.4% (Climate, 1,507→973), and 33.7% (Accessibility, 1,247→827), with every compressed response still parsing as valid JSON and citing the exact verified source figures.',
    'A separate the-token-company compression layer reduced a structured JSON-schema prompt by 3.9% and a long prose-context prompt by 20.6%, layered on top of the encoding above.',
    'Verified graceful degradation: without a Census or 511 API key, the corresponding agent still runs without that verified grounding rather than failing; without an Anthropic key, that section shows as unavailable rather than a fabricated result. There is no bundled mock data anywhere in the app.',
  ],
  scenarioRows: [
    { name: 'Climate', current: 62, y2040: 72, y2075: 84 },
    { name: 'Accessibility', current: 94, y2040: 96, y2075: 97 },
    { name: 'Housing', current: 78, y2040: 84, y2075: 91 },
    { name: 'Overall', current: 78, y2040: 84, y2075: 91 },
  ],
  risks: [
    { name: 'Heat island amplification', level: 'High' },
    { name: 'Stormwater management gap', level: 'Moderate' },
    { name: 'Construction emissions', level: 'Moderate' },
    { name: 'Pedestrian-vehicle conflict zones', level: 'Moderate' },
  ],
  interventions: [
    '+ Add tree canopy',
    '+ Mixed-income housing near transit',
    '+ Green infrastructure',
    '+ Safer crossings',
  ],
  specs: [
    { label: 'Sources', value: 'ACS / FEMA / Open-Meteo / 511 Transit / NLCD / Maps' },
  ] as CsSpec[],
  stages: [
    { num: 'S.01', tag: 'input', title: 'Address Input', body: 'User enters a real location or planning goal.' },
    { num: 'S.02', tag: 'etl', title: 'Data Pipeline', body: 'System pulls and normalizes public datasets across climate, transit, housing, and hazard layers.' },
    { num: 'S.03', tag: 'agents', title: 'Multi-Agent Analysis', body: 'Specialized agents evaluate tradeoffs independently, then combine findings into scenario scores.' },
    { num: 'S.04', tag: 'output', title: 'Planning Output', body: 'Dashboard surfaces risks, recommendations, and long-term scenario comparisons.' },
  ] as CsStage[],
  whyPull:
    "Planning decisions trade off development, climate exposure, mobility, and affordability — usually across tools that don't talk to each other.",
  whyBody:
    'UrbanPilot puts those tradeoffs in one view. Planners, students, and community teams enter a real address and get parallel agent analyses grounded in verified public data — enough to compare scenarios and defend a recommendation in minutes, not weeks.',
}

// ---------- BarelyAtWork / Flux ----------

export const flux = {
  date: 'apr_2026',
  title: 'Flux',
  tags: ['Voice AI', 'Gemini', 'Workflow JSON', '12+ integrations'],
  image: { src: '/photos/flux-glasses.jpg', alt: 'Justin wearing Meta Ray-Ban glasses, tapping the frame to give a voice command', wide: true, crop: true },
  desc: 'Voice-first automation platform on Meta Ray-Ban glasses — one spoken command triggers multi-step workflows across 12+ services, including Gmail, Slack, Notion, and Fetch.ai Agentverse. Built as BarelyAtWork at LA Hacks 2026, in a team of four over 36 hours.',
  codeUrl: 'https://github.com/trigtbh/lahacks-26',
  devpostUrl: 'https://devpost.com/software/idlemaxing',
  quote: '"send yesterday\'s demo clips to the team and block 30 minutes tomorrow morning"',
  pipelineSteps: [
    { name: 'transcribe', mark: '✓', kind: 'done', note: '42 ms' },
    { name: 'parse intent', mark: '✓', kind: 'done', note: '' },
    { name: 'generate workflow', mark: '✓', kind: 'done', note: '' },
    { name: 'validate params', mark: '✓', kind: 'core', note: 'core loop' },
    { name: 'repair missing fields', mark: '↻', kind: 'core', note: '2 fixed' },
    { name: 'ready', mark: '●', kind: 'ready', note: 'exec' },
  ] as { name: string; mark: string; kind: 'done' | 'core' | 'ready'; note: string }[],
  specs: [
    { label: 'Model', value: 'Gemini constrained parser' },
    { label: 'Integrations', value: 'Gmail / Slack / Notion / Calendar / Fetch.ai' },
  ] as CsSpec[],
  stages: [
    { num: 'S.01', tag: 'capture', title: 'Voice Capture', body: 'User speaks a messy natural-language command through wearable glasses.' },
    { num: 'S.02', tag: 'parse', title: 'Intent Parsing', body: 'Gemini extracts the workflow goal, target apps, actions, and required parameters.' },
    { num: 'S.03', tag: 'loop', title: 'Validation + Repair', body: 'A constrained schema checks missing or invalid fields, then repairs the workflow before execution.' },
    { num: 'S.04', tag: 'execute', title: 'Multi-App Execution', body: 'The final JSON triggers coordinated actions across email, messaging, calendar, and productivity tools.' },
  ] as CsStage[],
  decisions: [
    { num: 'D.01', title: 'Structured JSON over freeform agents', body: 'Reliable workflows require predictable schemas, not open-ended model output.' },
    { num: 'D.02', title: 'Repair loop for messy speech', body: 'Voice commands are incomplete by nature, so the system fills and corrects parameters before running.' },
  ],
}

// ---------- Skyline Transport ----------

export const skyline = {
  date: 'apr_2025',
  tags: ['CAD', 'Cleanroom Systems', 'Mechanical Design', 'Trade-off Analysis'],
  award: { place: '2nd', event: 'ASME CADathon' },
  desc: 'Modular overhead gantry and motorized cart system for semiconductor cleanroom material handling, designed around ISO 14644 constraints, vibration control, and a $2,300 BOM.',
  writeupUrl: '/skyline-transport-writeup.pdf',
  image: { src: '/projects/skyline-system.jpg', alt: 'CAD render of the full system: the gantry carries a tray stack along an overhead rail above the cart, which lifts a second tray stack to the handoff height' },
  beside: { src: '/covers/skyline.jpg', alt: 'CAD render of the locking head on the rail, holding the tray unit' },
  specs: [
    { label: 'Standard', value: 'ISO 14644 cleanroom' },
    { label: 'BOM', value: '~$2,300 constraint' },
    { label: 'Load', value: '5–50 lbs · FoS ≈ 4' },
  ] as CsSpec[],
  breakdown: [
    {
      num: 'A.01',
      title: 'Overhead Gantry',
      body: 'Modular T-slot rail system for scalable cleanroom layouts — routes reconfigure without floor changes, keeping traffic off ISO-controlled floorspace.',
    },
    {
      num: 'A.02',
      title: 'Locking Tray Assembly',
      body: 'Rotary mechanical locking head attaches and releases the storage unit — a passive interface with no powered actuation at the payload.',
    },
    {
      num: 'A.03',
      title: 'Motorized Cart Elevator',
      body: 'Standalone scissor-lift cart raises the storage unit to the handoff height — offloading lift duty from the gantry to cut structural load and improve operator safety.',
    },
  ] as { num: string; title: string; body: string }[],
  phases: [
    { num: 'P1', name: 'Research', note: 'ISO 14644 airflow, particulate + ESD constraints for fab material handling.' },
    { num: 'P2', name: 'Brainstorm', note: 'Floor AGVs vs. overhead routing vs. hybrid transfer concepts.' },
    { num: 'P3', name: 'Decision Matrix', note: 'Weighted trade-offs: cost, cleanliness, vibration, modularity.' },
    { num: 'P4', name: 'CAD Iteration', note: 'Gantry, locking head, tray, and cart modeled + refined as one assembly.' },
    { num: 'P5', name: 'Stress Testing', note: 'Tray assembly holds 5–50 lbs with FoS ≈ 4 under static load.' },
  ],
}

// ---------- EXCA-Scan ----------

export const excascan = {
  date: 'sep_2026',
  tags: ['Hardware', 'ESP32', 'Imitation learning', 'Physical Intelligence'],
  desc: 'An RC excavator put under learned control at the act-athon physical AI hackathon (Actor Labs × Physical Intelligence). The bucket comes off, a camera goes on, and a fine-tuned policy moves the arm around an object so it can be scanned into a to-scale CAD model.',
  codeUrl: 'https://github.com/KangJustin/rc-excavator-scanner',
  links: [{ label: 'Physical Intelligence on the hackathon', href: 'https://www.pi.website/blog/api-beta' }],
  role: 'Owned control and autonomy: driving the excavator from a computer through its own transmitter, collecting teleoperated demonstrations, and fine-tuning the policy. Teammates removed the bucket and mounted the camera, and built the reconstruction tool.',
  specs: [
    {
      label: 'Event',
      value: 'A weekend hackathon hosted by Actor, where 45 developers tried Physical Intelligence’s beta API.',
      link: { label: 'Their blog post', href: 'https://www.pi.website/blog/api-beta' },
    },
    { label: 'Platform', value: 'RC excavator · stock 2.4 GHz TX' },
    { label: 'Control', value: 'ESP32 wired to the transmitter board' },
    { label: 'Policy', value: 'Physical Intelligence · teleop fine-tune' },
    { label: 'Output', value: 'To-scale CAD via ArUco markers' },
  ] as CsSpec[],
  breakdown: [
    {
      num: 'B.01',
      title: 'Transmitter Hijack',
      body: 'The stock transmitter is a bare toy board — joystick potentiometers and pushbuttons into an encoder chip, with no digital or serial interface. Instead of modifying the RF link or receiver, an ESP32 is wired directly to the board and switches four controls: drive forward, turn, raise the arm and tilt the camera.',
    },
    {
      num: 'B.02',
      title: 'Learned Motion',
      body: 'Teleoperated demonstrations recorded through the same control path were used to fine-tune a Physical Intelligence model via its API, so the policy moves the camera arm around the target object.',
    },
    {
      num: 'B.03',
      title: 'Scale-True Scanning',
      body: 'A U20CAM-720P camera replaces the bucket, and ArUco markers placed around the object give the reconstruction pipeline real-world scale, so the output is a to-scale CAD model. We didn’t get to 3D-print one before the deadline, so its accuracy is untested.',
    },
  ],
}
