// Content for the project case-study pages (/projects/<slug>). Every
// field is optional in the page template; see components/simple/CasePage.tsx.

export interface CsSpec {
  label: string
  value: string
}

export interface CsStage {
  num: string
  tag: string
  title: string
  body: string
}

// ---------- Next Stop ----------

export const nextstop = {
  date: 'nov_2026',
  tags: ['iOS game', 'Mandarin (HSK)', 'SpriteKit + SwiftUI', 'Convex'],
  desc: 'A cozy iOS game for learning Mandarin by living it. A dragon picks you up outside your office and drops you in a small river town where nobody speaks English. A guide teaches you five words, then you use them on the townspeople: listen to Auntie Lin, read the sign on Old Chen’s door, order tea out loud. Every word comes from the HSK list, the official Mandarin proficiency exam, so you work through the curriculum while you play.',
  image: { src: '/projects/nextstop-level.jpg', alt: 'Four game screens: a guide teaching 你好, holding a button to speak to Teacher Wang, picking a reply to Auntie Lin, and a Level 1 clear screen with three stars and ¥35 earned' },
  specs: [
    { label: 'Award', value: '3rd · YC Consumer Mobile Hackathon ’26' },
    { label: 'Prize', value: 'An Apple Watch for each of us' },
    { label: 'Team', value: 'Three' },
    { label: 'Game', value: 'SpriteKit for the world, SwiftUI for dialogue and task panels' },
    { label: 'Speech', value: 'Apple Speech framework, scored on device' },
    { label: 'Backend', value: 'Convex: progress, word mastery, quest state' },
    { label: 'NPC memory', value: 'Supermemory: townspeople remember what you got wrong' },
  ] as CsSpec[],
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

// ---------- BuzzBuddy ----------

export const buzzbuddy = {
  date: 'jul_2026',
  title: 'BuzzBuddy',
  tags: ['Agentic AI', 'iOS · SwiftUI', 'FastAPI', 'Personal baseline'],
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
  evidence: [
    'No automated test suite exists for this prototype (verified: zero test files in the backend).',
    'Verified in code: each verdict is grounded in a specific per-test percent-deviation from the stored baseline value, not a single opaque score.',
    'Verification during the hackathon was manual/demo-driven — no measured pass rates, scripted-scenario counts, or response-time benchmarks are available to report.',
  ],
  limitations: [
    'Not medically validated and not more reliable than BAC testing — it measures deviation from a personal baseline only.',
    'No automated tests or regression suite.',
    'A Twilio SMS alert to a designated driver, and a secondary driver-Q&A agent, were built and worked during the hackathon but were removed before final submission — the current backend always ends a session with a plain-language summary rather than escalating to a contact.',
    'Several iOS tabs (Home/Events/Settings) are placeholder stubs not wired to real state beyond the check-in flow itself.',
  ],
  nextSteps: [
    'Add an automated/scripted-scenario test suite.',
    'Decide whether to re-add and harden the designated-driver notification path, or remove its remaining UI references.',
    'Wire the remaining placeholder tabs to real state.',
  ],
  specs: [
    { label: 'Award', value: '3rd · MLH × DigitalOcean AI Hackathon ’26' },
    { label: 'Baseline', value: 'Reaction / balance / memory, personal — not BAC' },
    { label: 'Tools', value: 'retrieve_baseline / request_test / analyze_deviation / update_confidence' },
    { label: 'Model', value: 'Claude 4.6 Sonnet · tool-calling loop' },
    { label: 'Output', value: 'Deviation confidence, never "safe to drive"' },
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
  limitations: [
    'No automated test suite (the repo\'s own README notes `npm test` reports "No tests found").',
    '511 GTFS transit grounding is Bay Area-specific; coverage elsewhere depends on the other four sources alone.',
    "Midjourney can't fetch localhost/LAN reference photos in local dev — the \"use the real photo as reference\" feature only works once deployed with a public URL.",
    'Google Maps imagery is only ever displayed, never used as Midjourney training/input data, except the explicit reference-image feature above.',
  ],
  nextSteps: [
    'Add an automated test suite.',
    'Extend verified transit grounding beyond the Bay Area.',
    'Verify the Midjourney reference-photo flow end-to-end once deployed.',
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
    { label: 'Agents', value: 'Climate / Housing / Accessibility / Urban Design' },
    { label: 'Sources', value: 'ACS / FEMA / Open-Meteo / 511 Transit / NLCD / Maps' },
    { label: 'Method', value: 'Parallel scenario analysis' },
    { label: 'Output', value: 'Risk + recommendation dashboard' },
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
  desc: 'Voice-first automation platform on Meta Ray-Ban glasses — one spoken command triggers multi-step workflows across 12+ services, including Gmail, Slack, Notion, and Fetch.ai Agentverse. Built as BarelyAtWork at LA Hacks 2026, in a team of four over 36 hours.',
  codeUrl: 'https://github.com/trigtbh/lahacks-26',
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
    { label: 'Input', value: 'Ray-Ban voice command' },
    { label: 'Model', value: 'Gemini constrained parser' },
    { label: 'Loop', value: 'validate → repair' },
    { label: 'Output', value: 'Executable workflow JSON' },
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

// ---------- BlastRadius ----------

export const blastradius = {
  date: 'jul_2026',
  title: 'BlastRadius',
  tags: ['Agentic AI', 'Jac · fullstack', 'Graph traversal', 'Static analysis'],
  desc: 'Agentic code-risk analyst: point it at a real repository, click a function you’re about to change, and a graph walker computes exactly what’s downstream — then an LLM agent explains the risk, grounded in the real source. Built for JacHacks SF 2026.',
  codeUrl: 'https://github.com/KangJustin/blastradius',
  proof: {
    safetyNote:
      'Prototype scoped to Python repositories, resolves calls by name (not full static analysis), and runs as a local tool — not a hosted service a visitor can point at their own repo yet.',
    role: 'Solo build: graph schema, walker traversal, agentic risk explainer, and the fullstack Jac frontend.',
  },
  contributions: [
    'Designed the graph schema (File/Function nodes, Calls/Imports edges) and the ast-based Python repo parser.',
    'Built the BlastRadius walker — a bounded, cycle-guarded traversal that computes the real call-graph blast radius of a target function.',
    'Built the explain_risk agent: a typed by llm() call returning a structured RiskAssessment, grounded via a read_source tool call rather than trusting the model to reason about code it hasn’t seen.',
    'Iterated the fullstack Jac frontend (ingest → select → analyze flow, interactive call-graph visualization, RiskReport) in JacHammer, and found and reported two real rendering bugs back into the build loop.',
    'Wrote deterministic test coverage for the parser, walker, and ingest pipeline, plus MockLLM-based tests for the agent so CI doesn’t require a live API key.',
  ],
  evidence: [
    'Verified against a known fixture repo: ingesting a 2-file, 4-function call chain (helper → process → main) correctly finds the full chain and excludes an unrelated function in the same file.',
    'Verified against a real, unrelated codebase: ingesting a separate hackathon project’s FastAPI backend (20 files) correctly found 19 functions and traced a real 2-hop caller chain for a target function, with the agent flagging it high severity based on those actual callers.',
    'Severity is normalized server-side after the LLM call rather than just prompted for — the model doesn’t reliably return a bare enum, so output like "Low - blast radius is small..." is mapped down to a strict low/medium/high before it reaches the UI.',
  ],
  limitations: [
    'Call resolution is name-based, not full static analysis — ambiguous on repos with many same-named functions.',
    'Only direct ast.Call targets are tracked; dynamic dispatch and decorators that rewrite call sites aren’t followed.',
    'Only .py files are parsed.',
    'Local tool, not hosted SaaS: ingest_repo reads a filesystem path on whatever machine the server runs on, so a deployed instance can’t yet ingest an arbitrary visitor’s repo without an upload or clone step.',
  ],
  nextSteps: [
    'Replace name-only call resolution with real import-aware static analysis.',
    'Support languages beyond Python.',
    'Add a repo-upload or clone-by-URL flow so a deployed instance can analyze a visitor’s own repo, not just one already on the server’s filesystem.',
  ],
  specs: [
    { label: 'Language', value: 'Jac (jaclang) — fullstack, one codebase' },
    { label: 'Traversal', value: 'walker:pub BlastRadius, bounded + cycle-guarded' },
    { label: 'Model', value: 'Claude Sonnet · typed by llm(), read_source tool' },
    { label: 'Output', value: 'summary / why_risky / could_break / severity' },
  ] as CsSpec[],
  stages: [
    { num: 'S.01', tag: 'ingest', title: 'Repo Ingest', body: 'A def:pub function parses a real repository with Python’s own ast module into File/Function nodes and Calls/Imports edges — the same graph the rest of the app reasons over.' },
    { num: 'S.02', tag: 'select', title: 'Select Target', body: 'Click a function node in the rendered call graph, or type a name directly, to set it as the blast-radius target.' },
    { num: 'S.03', tag: 'traverse', title: 'Walker Traversal', body: 'The BlastRadius walker makes real traversal decisions at runtime — bounded by hop count, guarded against cycles — to compute exactly what’s downstream.' },
    { num: 'S.04', tag: 'explain', title: 'Grounded Explanation', body: 'An agent explains the risk with a typed by llm() call, grounded by a read_source tool call against the real source — labeled AI-generated, distinct from the computed result beside it.' },
  ] as CsStage[],
  whyPull:
    'Blast radius is invisible. Before you change a function, you either guess what depends on it, or you grep and hope.',
  whyBody:
    'BlastRadius traverses the real call graph to compute exactly what’s downstream, then has an agent explain the risk in plain English — grounded in the graph’s own output, not a guess. Every claim in the UI is labeled by where it actually came from: computed from traversal, or AI-generated.',
}

// ---------- Skyline Transport ----------

export const skyline = {
  date: 'apr_2025',
  tags: ['CAD', 'Cleanroom Systems', 'Mechanical Design', 'Trade-off Analysis'],
  desc: 'Modular overhead gantry and motorized cart system for semiconductor cleanroom material handling, designed around ISO 14644 constraints, vibration control, and a $2,300 BOM.',
  writeupUrl: '/skyline-transport-writeup.pdf',
  specs: [
    { label: 'Award', value: '2nd · ASME CADathon ’25' },
    { label: 'Standard', value: 'ISO 14644 cleanroom' },
    { label: 'BOM', value: '~$2,300 constraint' },
    { label: 'Load', value: '5–50 lbs · FoS ≈ 4' },
  ] as CsSpec[],
  breakdown: [
    {
      num: 'A.01',
      title: 'Overhead Gantry',
      body: 'Modular T-slot rail system for scalable cleanroom layouts — routes reconfigure without floor changes, keeping traffic off ISO-controlled floorspace.',
      footnote: 't-slot extrusion · modular routing',
    },
    {
      num: 'A.02',
      title: 'Locking Tray Assembly',
      body: 'Rotary mechanical locking head attaches and releases the storage unit — a passive interface with no powered actuation at the payload, verified to FoS ≈ 4.',
      footnote: 'rotary lock · pull-out tray',
    },
    {
      num: 'A.03',
      title: 'Motorized Cart Elevator',
      body: 'Standalone cart raises the storage unit to the handoff height — offloading lift duty from the gantry to cut structural load and improve operator safety.',
      footnote: 'scissor lift · standalone drive',
    },
  ] as { num: string; title: string; body: string; footnote: string }[],
  phases: [
    { num: 'P1', name: 'Research', note: 'ISO 14644 airflow, particulate + ESD constraints for fab material handling.' },
    { num: 'P2', name: 'Brainstorm', note: 'Floor AGVs vs. overhead routing vs. hybrid transfer concepts.' },
    { num: 'P3', name: 'Decision Matrix', note: 'Weighted trade-offs: cost, cleanliness, vibration, modularity.' },
    { num: 'P4', name: 'CAD Iteration', note: 'Gantry, locking head, tray, and cart modeled + refined as one assembly.' },
    { num: 'P5', name: 'Stress Testing', note: 'Tray assembly holds 5–50 lbs with FoS ≈ 4 under static load.' },
    { num: 'P6', name: 'Future Work', note: 'Powered trolley drive, closed-loop positioning, multi-bay routing.' },
  ],
}

// ---------- Exoplanet Transit ----------

export const exoplanet = {
  date: 'aug_2026',
  tags: ['Astrophysics', 'Python · lightkurve', 'Signal Processing', 'Kepler Photometry'],
  desc: 'Kepler photometry pipeline that detects, characterizes, and stress-tests a real exoplanet transit signal — built with a 7-person team for Astron 9 (Introduction to Python for Astrophysics).',
  writeupUrl: '/exoplanet-transit-writeup.pdf',
  specs: [
    { label: 'Target', value: 'Kepler-8b · KIC 6922244' },
    { label: 'Period', value: '3.52 d · BLS power ≈570' },
    { label: 'Transit depth', value: '0.45% · Rp ≈ 0.115 R☉' },
    { label: 'Habitability', value: '1661.7 K · not habitable' },
  ] as CsSpec[],
  breakdown: [
    {
      num: 'B.01',
      title: 'Data Cleaning & Detrending',
      body: 'Pulled Kepler photometry with lightkurve, stripped NaNs and 5σ outliers, normalized flux, then flattened the curve to remove stellar rotation and starspot drift while preserving the short transit dips.',
      footnote: 'lightkurve · remove_outliers · flatten()',
    },
    {
      num: 'B.02',
      title: 'Transit Detection (BLS)',
      body: 'A Box Least Squares periodogram returned a dominant peak at 3.52 days, power ≈570 against a ≈10–50 noise floor. Phase-folding at that period produced a clean, repeating box-shaped dip — not a one-off event.',
      footnote: 'BLS periodogram · phase fold',
    },
    {
      num: 'B.03',
      title: 'Radius & Companion Check',
      body: 'Transit depth gives planet radius via Rp = R*√δ: 0.115 solar radii against Kepler-8b’s published 0.146 (21% error, mostly limb darkening). A scipy N-body simulator then tested transit-timing variations for signs of a hidden second planet.',
      footnote: 'scipy.curve_fit · solve_ivp N-body',
    },
    {
      num: 'B.04',
      title: 'Habitability',
      body: 'Kepler’s third law places the planet 0.0483 AU out — 8× closer than Mercury — with an equilibrium temperature of 1661.7 K. The computed habitable zone spans 1.642–2.365 AU, well outside the planet’s orbit.',
      footnote: "Kepler's 3rd law · equilibrium temp",
    },
  ] as { num: string; title: string; body: string; footnote: string }[],
  phases: [
    {
      num: 'P1',
      name: 'Method Selection',
      note: 'Compared transit, radial velocity, direct imaging, and microlensing; chose transit for reliability and open data.',
    },
    { num: 'P2', name: 'Data Acquisition', note: 'Pulled Kepler photometry for KIC 6922244 (Kepler-8) with lightkurve.' },
    {
      num: 'P3',
      name: 'Cleaning & Detrending',
      note: 'Removed NaNs/outliers, normalized flux, flattened long-term stellar variability.',
    },
    {
      num: 'P4',
      name: 'Period Search',
      note: 'Ran a BLS periodogram, found the dominant 3.52-day peak, phase-folded the light curve.',
    },
    {
      num: 'P5',
      name: 'Physical Characterization',
      note: 'Derived planet radius, semi-major axis, equilibrium temperature, and habitable-zone boundaries.',
    },
    {
      num: 'P6',
      name: 'Companion Check',
      note: 'Built a scipy N-body simulator to test whether timing variations hinted at a hidden second planet.',
    },
  ],
}

// ---------- EXCA-Scan ----------

export const excascan = {
  date: 'sep_2026',
  tags: ['Hardware', 'ESP32', 'Imitation learning', 'Physical Intelligence'],
  desc: 'An RC excavator put under learned control at the act-athon physical AI hackathon (Actor Labs × Physical Intelligence). The bucket comes off, a camera goes on, and a fine-tuned policy moves the arm around an object so it can be scanned into a to-scale CAD model.',
  role: 'Owned control and autonomy: driving the excavator from a computer through its own transmitter, collecting teleoperated demonstrations, and fine-tuning the policy. Teammates removed the bucket and mounted the camera, and built the reconstruction tool.',
  specs: [
    { label: 'Platform', value: 'RC excavator · stock 2.4 GHz TX' },
    { label: 'Control', value: 'ESP32 → digital pots + MOSFETs' },
    { label: 'Policy', value: 'Physical Intelligence · teleop fine-tune' },
    { label: 'Output', value: 'To-scale CAD via ArUco markers' },
  ] as CsSpec[],
  breakdown: [
    {
      num: 'B.01',
      title: 'Transmitter Hijack',
      body: 'The stock transmitter is a bare toy board — joystick potentiometers and pushbuttons into an encoder chip, with no digital or serial interface. Instead of modifying the RF link or receiver, an ESP32 drives digital potentiometers on the joystick lines and MOSFETs on the button contacts.',
      footnote: 'esp32 · digital pots · mosfet switches',
    },
    {
      num: 'B.02',
      title: 'Learned Motion',
      body: 'Teleoperated demonstrations recorded through the same control path were used to fine-tune a Physical Intelligence model via its API, so the policy moves the camera arm around the target object.',
      footnote: 'teleop demos · pi api fine-tune',
    },
    {
      num: 'B.03',
      title: 'Scale-True Scanning',
      body: 'A U20CAM-720P camera replaces the bucket, and ArUco markers placed around the object give the reconstruction pipeline real-world scale, so the output is a CAD model at true dimensions.',
      footnote: 'u20cam-720p · aruco markers',
    },
  ],
  phases: [
    { num: 'P1', name: 'Constraint', note: 'Stock toy transmitter with no digital or serial interface.' },
    { num: 'P2', name: 'Control Path', note: 'ESP32 driving digital pots and MOSFETs on the transmitter, built on a breadboard.' },
    { num: 'P3', name: 'Camera Mount', note: 'Bucket removed; camera mounted so the arm gives it up/down travel.' },
    { num: 'P4', name: 'Demonstrations', note: 'Teleoperated scanning runs recorded through the same control path.' },
    { num: 'P5', name: 'Fine-Tune', note: 'Physical Intelligence model fine-tuned on the demos via API.' },
    { num: 'P6', name: 'Reconstruction', note: "Swapped our COLMAP pipeline for a teammate's tool; ArUco markers set the scale." },
  ],
  limitations: [
    'None of the scanned CAD models were 3D-printed before the deadline, so scan-to-part accuracy is untested.',
    'Control electronics are still on a breadboard.',
  ],
}
