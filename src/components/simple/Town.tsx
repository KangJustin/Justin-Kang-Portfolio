import type { MouseEvent } from 'react'
import townDay from '../../assets/town-day.svg?raw'
import townNight from '../../assets/town-night.svg?raw'
import roadDay from '../../assets/road-day.svg?raw'
import roadNight from '../../assets/road-night.svg?raw'
import type { Navigate } from './Layout'

// The drawings come from scripts/town/make-town.py. Both the day and night
// versions are in the page and the stylesheet shows one, so the right one is
// there from the first paint.
function DayNight({ day, night }: { day: string; night: string }) {
  return (
    <>
      <div className="day" dangerouslySetInnerHTML={{ __html: day }} />
      <div className="night" dangerouslySetInnerHTML={{ __html: night }} />
    </>
  )
}

// The whole town. Each building is a real link to its case study.
export function Town({ navigate }: { navigate: Navigate }) {
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    const href = (e.target as Element).closest('a.place')?.getAttribute('href')
    if (!href) return
    e.preventDefault()
    navigate(href)
  }
  return (
    <div className="town-scroll" onClick={onClick}>
      <DayNight day={townDay} night={townNight} />
    </div>
  )
}

// A strip of the town's road, on every other page.
export const Road = () => (
  <div className="road-strip" aria-hidden="true">
    <DayNight day={roadDay} night={roadNight} />
  </div>
)

// Switches day and night and remembers it. Until it's used, the site follows
// the visitor's light or dark setting (see the script in index.html).
export function TimeButton() {
  const flip = () => {
    const root = document.documentElement
    const night = root.dataset.time ? root.dataset.time === 'night' : matchMedia('(prefers-color-scheme: dark)').matches
    const next = night ? 'day' : 'night'
    root.dataset.time = next
    try {
      localStorage.setItem('time', next)
    } catch {
      // Private browsing: it still switches, it just isn't remembered.
    }
  }
  return (
    <button type="button" className="button time" onClick={flip}>
      Day / night
    </button>
  )
}
