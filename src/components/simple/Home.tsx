import { site } from '../../data/site'
import { projects } from '../../data/projects'
import { Buttons, Tile } from './Wall'
import type { Navigate } from './Layout'

// '/' — the tile wall: a yellow name tile, then every project as a
// picture, then the buttons. Sizes and crops live in data/projects.ts.
export function Home({ navigate }: { navigate: Navigate }) {
  return (
    <div className="sb-page">
      <main id="main-content" className="sb-wrap wall">
        <header className="name-tile">
          <h1>
            {site.name.split(' ').map((n) => (
              <span key={n}>{n} </span>
            ))}
          </h1>
          <p>{site.intro}</p>
        </header>
        {projects.map((p) => (
          <Tile key={p.title} project={p} navigate={navigate} />
        ))}
        <Buttons navigate={navigate} />
      </main>
    </div>
  )
}
