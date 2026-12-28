import bay from '../../assets/map-bay.svg?raw'
import la from '../../assets/map-la.svg?raw'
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

function Icon({ project }: { project: string }) {
  return (
    <svg viewBox="0 0 12 8" shapeRendering="crispEdges" aria-hidden="true">
      <Pixels map={ICONS[project] ?? []} colors={COLORS} />
    </svg>
  )
}

function Pin({ map, place, navigate }: { map: TownMap; place: Place; navigate: Navigate }) {
  const href = projects.find((p) => p.title === place.project)?.caseStudy ?? '/projects'
  const left = ((place.lon - map.west) / (map.east - map.west)) * 100
  const top = ((map.north - place.lat) / (map.north - map.south)) * 100
  return (
    <li className={`pin pin--${place.side}`} style={{ left: `${left}%`, top: `${top}%` }}>
      <Link href={href} navigate={navigate} className="pin__sign">
        <Icon project={place.project} />
        <span>
          <b>{place.label ?? place.project}</b>
          <span className="pin__at">
            {place.at}
            <br />
            {place.city}
          </span>
        </span>
      </Link>
    </li>
  )
}

export function Places({ navigate }: { navigate: Navigate }) {
  return (
    <div className="places">
      {maps.map((m) => (
        <section key={m.id} className="place-map">
          <h3 className="place-map__title">{m.title}</h3>
          <div className="place-map__view">
            <div dangerouslySetInnerHTML={{ __html: DRAWINGS[m.id] }} />
            <ul>
              {m.places.map((p) => (
                <Pin key={p.project} map={m} place={p} navigate={navigate} />
              ))}
            </ul>
          </div>
          {/* Phones only: the signs there have room for the name and nothing else. */}
          <ul className="place-map__list">
            {m.places.map((p) => (
              <li key={p.project}>
                <Icon project={p.project} />
                <span>
                  <b>{p.label ?? p.project}</b> {p.at}, {p.city}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
