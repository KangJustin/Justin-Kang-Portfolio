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
  const style: CSSProperties = { objectPosition: pos, ...(p.cover.mat && { objectFit: 'contain', background: p.cover.mat }) }
  return p.cover.video ? (
    <CoverVideo src={p.cover.video} poster={p.cover.src} alt={p.cover.alt} style={style} />
  ) : (
    <img src={p.cover.src} alt={p.cover.alt} style={style} loading="lazy" />
  )
}

const DEFAULT_WIDTH = 8

// One project as a shopfront: its name on the sign, a ribbon if it won a
// place, and the picture in the window. The shop is the link. Its description
// sits underneath; `short` puts one line inside the frame instead. The row
// stretches to fill the wall, so a new project never leaves a hole.
export function Tile({ project: p, navigate, date, short }: { project: Project; navigate: Navigate; date?: string; short?: boolean }) {
  const t = p.tile
  return (
    <div className="lot" style={{ '--w': t?.width ?? DEFAULT_WIDTH } as CSSProperties}>
      <Link href={p.caseStudy ?? '/projects'} navigate={navigate} className={`shop${t?.tall ? ' shop--tall' : ''}`}>
        <span className="shop__sign">
          <b>{p.title}</b>
          {t?.place && (
            <i>
              {t.place}
              <span> place</span>
            </i>
          )}
        </span>
        <span className="shop__window">
          <Cover project={p} focus={t?.focus} />
        </span>
        {short && <span className="shop__line">{t?.line ?? p.tags[0]}</span>}
      </Link>
      {!short && (
        <p className="lot__text">
          {date && <span className="lot__date">{date}</span>}
          {t?.text ?? p.desc}
          {t?.link && (
            <>
              {' '}
              <Link href={t.link.href} navigate={navigate} className="sb-link-u">
                {t.link.label}
              </Link>
            </>
          )}
        </p>
      )}
    </div>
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
          <Tile key={p.title} project={p} navigate={navigate} short />
        ))}
      </div>
    </section>
  )
}

const buttons = [
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Résumé', href: site.links.resume },
  { label: 'Email me', href: `mailto:${site.email}` },
  { label: 'LinkedIn', href: site.links.linkedin },
  { label: 'X', href: site.links.x },
]

// The row of buttons on home and at the end of every page, minus the page
// you're on.
export function Buttons({ navigate, current }: { navigate: Navigate; current?: string }) {
  return (
    <nav className="buttons" aria-label="More">
      {buttons
        .filter((b) => b.href !== current)
        .map((b, i) => (
          <Link key={b.label} href={b.href} navigate={navigate} className={`button${i === 0 ? ' button--primary' : ''}`}>
            {b.label}
          </Link>
        ))}
    </nav>
  )
}
