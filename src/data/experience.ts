export interface Experience {
  dates: string
  loc: string
  org: string
  role: string
  summary: string
  image?: { src: string; alt: string }
}

// Verified entries from Justin's resume (Oct 2026). Most recent first.

export const experience: Experience[] = [
  {
    dates: 'dec_2026 — present',
    loc: 'berkeley, ca',
    org: 'Sutardja Center for Entrepreneurship & Technology (SCET), UC Berkeley',
    role: 'Course Coordinator · Newton Lecture Series',
    summary:
      'Co-run the Newton Berkeley Changemaker Series, a weekly speaker course for 200+ students that I took myself in Spring 2026. Bring in guest speakers from invitation to follow-up, run enrollment, bCourses and in-class operations, and support students much like a TA. Create social and promo content and gather photos and stories for SCET newsletters and reports.',
  },
  {
    dates: 'fall_2026 — present',
    loc: 'berkeley, ca',
    org: 'Ambi Robotics',
    role: 'Robotics QA Intern',
    summary:
      'Test and validate the AI-powered AmbiSort and AmbiStack pick-and-place systems alongside the CTO and software team. Diagnose failures from system logs and Grafana dashboards and triage 1–2 defect tickets a day in Jira and Asana; caught a recurring gantry collision fault and reported it with suggested fixes. Led 3 customer demos of the conveyor system and operator HMI.',
  },
  {
    dates: 'oct_2024 — may_2026',
    loc: 'berkeley, ca',
    org: 'Berkeley AI Research — Robotic AI & Learning Lab',
    role: 'Undergraduate Research Assistant',
    summary:
      'Designed and ran measurement studies across 15+ experimental configurations, isolating performance factors and failure modes. A/B-tested ML policy variants to quantify trade-offs, and processed large-scale operational datasets in Python/Pandas for engineering stakeholders.',
  },
  {
    dates: 'may_2024 — may_2026',
    loc: 'hybrid',
    org: 'Hispanic Scholarship Fund',
    role: 'YLS Scholar Squad Leader · College Consultant',
    summary:
      'Mentored 15+ high school seniors one-on-one across two application cycles; facilitated operations at the 2024 USC and 2025 Princeton Young Leaders Summits. Mentees admitted to Yale, Columbia, Brown, Tufts (QuestBridge), USC, WashU, and UC Berkeley, including a Gates Scholarship recipient.',
  },
  {
    dates: 'jul_2024 — aug_2024',
    loc: 'inglewood, ca',
    org: 'Los Angeles Rams (NFL)',
    role: 'Football Operations Intern',
    summary:
      'Managed training camp operations for 4,000+ attendees, coordinating logistics against team and fan-engagement goals. Streamlined internal workflows by communicating across executive, coaching, and event stakeholders.',
  },
]
