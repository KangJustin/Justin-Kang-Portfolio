import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import { navItems } from '../../data/nav'
import { site } from '../../data/site'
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

// Every page except home: the name tile and section links on top, a big
// title, the page, and the same buttons as the home page at the bottom.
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
      <div className="sb-wrap">
        <header className="sb-top">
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
        </header>
        <main id="main-content">
          <h1 className="sb-title">{title}</h1>
          {children}
        </main>
        <footer className="sb-foot">
          <Buttons navigate={navigate} current={current} />
        </footer>
      </div>
    </div>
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
