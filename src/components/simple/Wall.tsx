import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { site } from '../../data/site'
import { projects } from '../../data/projects'
import type { Project } from '../../data/projects'
import { Link } from './Layout'
import type { Navigate } from './Layout'

// Silent looping cover. Plays only while on screen; people who ask for
// reduced motion just see the picture.
function CoverVideo({ src, poster, alt, style }: { src: string; poster: string; alt: string; style?: CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return (
    <video ref={ref} src={src} poster={poster} role="img" aria-label={alt} style={style} muted loop playsInline preload="none" />
  )
}

// A project's picture: its video loop, its still, or a plain tile.
export function Cover({ project: p, focus }: { project: Project; focus?: string }) {
  if (!p.cover) return null
  const pos = focus ?? p.cover.focus
  const style = pos ? { objectPosition: pos } : undefined
  return p.cover.video ? (
    <CoverVideo src={p.cover.video} poster={p.cover.src} alt={p.cover.alt} style={style} />
  ) : (
    <img src={p.cover.src} alt={p.cover.alt} style={style} loading="lazy" />
  )
}

const DEFAULT_WIDTH = 8

// One project as a shopfront: its name on the sign, a ribbon if it won a
// place, the picture in the window, and one line under it. The row it sits
// in stretches to fill the wall, so a new project never leaves a hole.
// `date` goes in front of that line on the Projects page.
export function Tile({ project: p, navigate, date }: { project: Project; navigate: Navigate; date?: string }) {
  const w = p.tile?.width ?? DEFAULT_WIDTH
  return (
    <Link
      href={p.caseStudy ?? '/projects'}
      navigate={navigate}
      className={`shop${p.tile?.wide ? ' shop--wide' : ''}${p.tile?.tall ? ' shop--tall' : ''}`}
      style={{ '--w': w } as CSSProperties}
    >
      <span className="shop__sign">
        <b>{p.title}</b>
        {p.tile?.place && <i>{p.tile.place}</i>}
      </span>
      <span className="shop__window">
        <Cover project={p} focus={p.tile?.focus} />
      </span>
      <span className="shop__line">
        {date && `${date} · `}
        {p.tile?.line ?? p.tags[0]}
      </span>
    </Link>
  )
}

// The three projects after this one, at the end of a case study.
export function MoreProjects({ after, navigate }: { after: string; navigate: Navigate }) {
  const i = projects.findIndex((p) => p.caseStudy === `/projects/${after}`)
  const next = [1, 2, 3].map((n) => projects[(i + n) % projects.length])
  return (
    <section className="sb-more">
      <h2 className="sb-h2">More projects</h2>
      <div className="wall">
        {next.map((p) => (
          <Tile key={p.title} project={p} navigate={navigate} />
        ))}
      </div>
    </section>
  )
}

const buttons = [
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Résumé', href: site.links.resume },
  { label: 'Email me', href: `mailto:${site.email}` },
]

// The row of buttons that closes every page.
export function Buttons({ navigate, current }: { navigate: Navigate; current?: string }) {
  return (
    <nav className="buttons" aria-label="More">
      {buttons
        .map((b) => (b.href === current ? { label: 'Projects', href: '/projects' } : b))
        .map((b, i) => (
          <Link key={b.label} href={b.href} navigate={navigate} className={`button${i === 0 ? ' button--primary' : ''}`}>
            {b.label}
          </Link>
        ))}
    </nav>
  )
}
