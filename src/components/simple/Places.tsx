import bay from '../../assets/map-bay.svg?raw'
import la from '../../assets/map-la.svg?raw'
import california from '../../assets/map-ca.svg?raw'
import { maps } from '../../data/places'
import type { Place, TownMap } from '../../data/places'
import { projects } from '../../data/projects'
import { Link } from './Layout'
import type { Navigate } from './Layout'
import { Pixels } from './Pixels'

const DRAWINGS = { bay, la }

const COLORS: Record<string, string> = {
  K: '#20262b', G: '#8b919b', W: '#dfe6ea', L: '#7fc4e6', Y: '#ffcf33', y: '#d9a066', O: '#f7b21b',
  R: '#d1493f', N: '#2f7d5b', A: '#f3e3bd', I: '#4d62a3', V: '#4fa35c',
}

// A small picture of each project for its sign.
const ICONS: Record<string, string[]> = {
  'Stair Master': ['..WWW.......', '..KKK.....yy', '.WWWWW..yyyy', '.GWWWG..yyyy', '..WWW.yyyyyy', '..W.W.yyyyyy', '..W.yyyyyyyy', 'yyyyyyyyyyyy'],
  'Next Stop': ['.....NN.....', '..NNNNNNNN..', '...AARRAA...', '...AARRAA...', 'NNNNNNNNNNNN', '.RAAARRAAAR.', '.RAAARRAAAR.', '..AAARRAAA..'],
  'EXCA-Scan': ['......OOOO..', '.OOOO.O..OO.', '.OLLO.O...O.', '.OLLOOO...O.', '.OOOOOO..GG.', 'KKKKKKKK.GG.', 'KGKGKGKK....', '.KKKKKK.....'],
  'Skyline Transport': ['KKKKKKKKKKKK', '.....GG.....', '.....GG.....', '.GGGGGGGGGG.', '.G........G.', '.GGLLGGLLGG.', '.G........G.', '.GGGGGGGGGG.'],
  UrbanPilot: ['..VVVVVVVV..', '..IIIIIIII..', '..IYYIIYYI..', '.VVVVVVVVVV.', '..IYYIIYYI..', '.VVVVVVVVVV.', '..IIIKKIII..', '..IIIKKIII..'],
  Flux: ['............', 'KKKKK..KKKKK', 'KLLLKKKKLLLK', 'KLLLK..KLLLK', 'KLLLK..KLLLK', 'KKKKK..KKKKK', '............', '............'],
  'Oxford Driving School': ['....YYYY....', '...IIIIII...', '..ILLIILLI..', '..ILLIILLI..', 'IIIIIIIIIIII', 'YIIIIIIIIIIR', '.IKKIIIIKKI.', '..KK....KK..'],
}

interface Edges {
  west: number
  east: number
  south: number
  north: number
}

// Where a coordinate falls on a map, as CSS percentages.
const spot = (m: Edges, at: { lat: number; lon: number }) => ({
  left: `${((at.lon - m.west) / (m.east - m.west)) * 100}%`,
  top: `${((m.north - at.lat) / (m.north - m.south)) * 100}%`,
})

// A small California with a box around the part this map shows. The edges
// match CA in scripts/town/make-map.py.
const CALIFORNIA: Edges = { west: -124.9, east: -113.9, south: 32.2, north: 42.4 }

function Locator({ map }: { map: TownMap }) {
  return (
    <div className="locator" aria-hidden="true">
      <div className="locator__state">
        <div dangerouslySetInnerHTML={{ __html: california }} />
        <i style={spot(CALIFORNIA, { lat: (map.north + map.south) / 2, lon: (map.west + map.east) / 2 })} />
      </div>
    </div>
  )
}

function Icon({ project }: { project: string }) {
  return (
    <svg viewBox="0 0 12 8" shapeRendering="crispEdges" aria-hidden="true">
      <Pixels map={ICONS[project] ?? []} colors={COLORS} />
    </svg>
  )
}

const pageOf = (place: Place) => projects.find((p) => p.title === place.project)?.caseStudy ?? '/projects'

export function Places({ navigate }: { navigate: Navigate }) {
  return (
    <section className="built">
      <h2 className="sb-h2">Where I built them</h2>
      <div className="places">
        {maps.map((m) => (
          <div key={m.id} className="place-map">
            <h3 className="place-map__title">{m.title}</h3>
            <div className="place-map__view">
              <div dangerouslySetInnerHTML={{ __html: DRAWINGS[m.id] }} />
              {m.labels.map((l) => (
                <span key={l.text} className={`map-label map-label--${l.kind}`} style={spot(m, l)} aria-hidden="true">
                  {l.text}
                </span>
              ))}
              <Locator map={m} />
              <ul>
                {m.places.map((p) => (
                  <li key={p.project} className={`pin pin--${p.side}`} style={spot(m, p)}>
                    <Link href={pageOf(p)} navigate={navigate} className="pin__sign">
                      {p.label ?? p.project}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        {/* The signs only have room for a name, so the places are listed here. */}
        <ul className="place-list">
          {maps
            .flatMap((m) => m.places)
            .map((p) => (
              <li key={p.project}>
                <Link href={pageOf(p)} navigate={navigate}>
                  <Icon project={p.project} />
                  <span>
                    <b>{p.label ?? p.project}</b>
                    {p.at}, {p.city}
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}
