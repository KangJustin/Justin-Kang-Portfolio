import { site } from '../../data/site'
import { fmtDate, navItems } from '../../data/nav'
import { featured } from '../../data/projects'
import { Link } from './Layout'
import type { Navigate } from './Layout'

// '/' — black page, name in small italics, one line on who I am, and a
// big serif list of sections. Layout follows "G — Simple black.pdf", plus
// one featured project beside the list (below it on small screens).
export function Home({ navigate }: { navigate: Navigate }) {
  return (
    <div className="sb-page">
      <main id="main-content" className="sb-wrap sb-home">
        <header className="sb-head">
          <h1 className="sb-name">{site.name}</h1>
          <p className="sb-line">{site.intro}</p>
        </header>
        <div className="sb-home__body">
          <nav aria-label="Sections">
            <ul className="sb-menu">
              {navItems.map((it) => (
                <li key={it.label}>
                  <Link href={it.href} navigate={navigate} external={it.external} className="sb-menu__link">
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href={featured.href} navigate={navigate} className="sb-card sb-feature">
            <div className="sb-card__img">
              <img src={featured.image.src} alt={featured.image.alt} width={1200} height={900} />
            </div>
            <h2 className="sb-card__title">{featured.title}</h2>
            <p className="sb-feature__line">{featured.line}</p>
            <p className="sb-card__meta">
              {featured.award} · {fmtDate(featured.date)}
            </p>
          </Link>
        </div>
      </main>
    </div>
  )
}
