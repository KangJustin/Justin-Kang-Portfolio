import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import { navItems } from '../../data/nav'
import { site } from '../../data/site'
import { Road, TimeButton } from './Town'
import { Buttons } from './Wall'

export type Navigate = (to: string) => void

// Internal link that routes client-side; external links open in a new tab.
export function Link({
  href,
  navigate,
  external,
  className,
  style,
  current,
  children,
}: {
  href: string
  navigate: Navigate
  external?: boolean
  className?: string
  style?: CSSProperties
  current?: boolean
  children: ReactNode
}) {
  if (external || /^(https?:|mailto:)/.test(href) || href.endsWith('.pdf')) {
    const newTab = !href.startsWith('mailto:')
    return (
      <a href={href} className={className} style={style} {...(newTab ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {children}
      </a>
    )
  }
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navigate(href)
  }
  return (
    <a href={href} className={className} style={style} aria-current={current ? 'page' : undefined} onClick={onClick}>
      {children}
    </a>
  )
}

// Every page except home: signs for the sections over a strip of the town's
// road, a big title, the page, and the home page's buttons at the bottom.
export function Layout({
  title,
  current,
  navigate,
  children,
}: {
  title: string
  current?: string
  navigate: Navigate
  children: ReactNode
}) {
  return (
    <div className="sb-page">
      <header className="sky">
        <div className="sb-top">
          <Link href="/" navigate={navigate} className="sb-home">
            {site.name}
          </Link>
          <nav aria-label="Sections">
            <ul>
              {navItems.map((it) => (
                <li key={it.label}>
                  <Link href={it.href} navigate={navigate} external={it.external} current={it.href === current}>
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <TimeButton />
        </div>
        <Road />
      </header>
      <div className="sb-wrap">
        <main id="main-content">
          <h1 className="sb-title">{title}</h1>
          {children}
        </main>
        {/* Contact is already a page of buttons. */}
        {current !== '/contact' && (
          <footer className="sb-foot">
            <Buttons navigate={navigate} current={current} />
          </footer>
        )}
      </div>
    </div>
  )
}

// Under a case study's title, if the project placed: a red square with the
// number, then "1st place, <track> · <event>".
export function Award({ place, track, event }: { place: string; track?: string; event: string }) {
  return (
    <p className="sm-award">
      <span className="sm-award__mark" aria-hidden="true">
        {parseInt(place)}
      </span>
      <span>
        {place} place{track && `, ${track}`} · <span className="sb-muted">{event}</span>
      </span>
    </p>
  )
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="sb-section">
      <h2 className="sb-h2">{title}</h2>
      {children}
    </section>
  )
}
