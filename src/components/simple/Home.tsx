import { site } from '../../data/site'
import { projects } from '../../data/projects'
import { Buttons, Tile } from './Wall'
import { TimeButton, Town } from './Town'
import { Wave } from './Wave'
import { Link } from './Layout'
import type { Navigate } from './Layout'

// '/' — the pixel town, my intro and the buttons, then every project as a
// shopfront. Tile sizes, ribbons and crops live in data/projects.ts.
export function Home({ navigate }: { navigate: Navigate }) {
  return (
    <div className="sb-page">
      <header className="stage">
        <Town navigate={navigate} />
        <TimeButton />
      </header>
      <main id="main-content" className="sb-wrap">
        {/* The town already shows the name; this is for screen readers, and for phones. */}
        <h1 className="home-name">{site.name}</h1>
        <div className="hello">
          <div>
            <p>{site.intro}</p>
            <Buttons navigate={navigate} />
          </div>
          <Wave />
        </div>
        <h2 className="sb-h2">Around town</h2>
        <div className="wall">
          {projects.map((p) => (
            <Tile key={p.title} project={p} navigate={navigate} />
          ))}
        </div>
        <p className="home-map">
          <Link href="/projects" navigate={navigate} className="button">
            See where I built them
          </Link>
        </p>
      </main>
    </div>
  )
}
