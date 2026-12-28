export interface Experience {
  dates: string
  loc: string
  org: string
  role: string
  points: string[] // short lines, strongest result first
  image?: { src: string; alt: string }
}

// Verified entries from Justin's resume (Oct 2026). Most recent first.

export const experience: Experience[] = [
  {
    dates: 'fall_2026 — present',
    loc: 'berkeley, ca',
    org: 'Ambi Robotics',
    role: 'Robotics QA Intern',
    points: [
      'Caught a recurring gantry collision fault and reported it with suggested fixes.',
      'Test the AI-powered AmbiSort and AmbiStack pick-and-place systems with the CTO and software team, triaging 1–2 defect tickets a day from system logs and Grafana dashboards.',
      'Led 3 customer demos of the conveyor system and operator HMI.',
    ],
  },
  {
    dates: 'dec_2026 — present',
    loc: 'berkeley, ca',
    org: 'Sutardja Center for Entrepreneurship & Technology (SCET), UC Berkeley',
    role: 'Course Coordinator · Newton Lecture Series',
    points: [
      'Co-run the Newton Berkeley Changemaker Series, a weekly speaker course for 200+ students that I took myself in Spring 2026.',
      'Bring in guest speakers, from invitation to follow-up, and run enrollment, bCourses and in-class operations.',
      'Create promo content and gather photos and stories for SCET newsletters and reports.',
    ],
  },
  {
    dates: 'oct_2024 — may_2026',
    loc: 'berkeley, ca',
    org: 'Berkeley AI Research — Robotic AI & Learning Lab',
    role: 'Undergraduate Research Assistant',
    points: [
      'Designed and ran measurement studies across 15+ experimental configurations, isolating performance factors and failure modes.',
      'A/B-tested ML policy variants to quantify trade-offs.',
      'Processed large-scale operational datasets in Python/Pandas for engineering stakeholders.',
    ],
  },
  {
    dates: 'may_2024 — may_2026',
    loc: 'hybrid',
    org: 'Hispanic Scholarship Fund',
    role: 'YLS Scholar Squad Leader · College Consultant',
    points: [
      'Mentees admitted to Yale, Columbia, Brown, Tufts (QuestBridge), USC, WashU, and UC Berkeley, including a Gates Scholarship recipient.',
      'Mentored 15+ high school seniors one-on-one across two application cycles.',
      'Facilitated operations at the 2024 USC and 2025 Princeton Young Leaders Summits.',
    ],
  },
  {
    dates: 'jul_2024 — aug_2024',
    loc: 'inglewood, ca',
    org: 'Los Angeles Rams (NFL)',
    role: 'Football Operations Intern',
    points: [
      'Managed training camp operations for 4,000+ attendees.',
      'Coordinated logistics and communication across executive, coaching, and event stakeholders.',
    ],
  },
]
