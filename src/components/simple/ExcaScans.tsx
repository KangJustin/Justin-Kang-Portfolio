import { Clip, Clips } from './Clips'

// Camera footage from the EXCA-Scan recording runs (public/projects/excascan).
// All of it was recorded while a person drove the excavator.

const DIR = '/projects/excascan'

const OBJECTS = [
  { name: 'controller', what: 'An RC controller' },
  { name: 'hardhat', what: 'A hard hat' },
  { name: 'ball', what: 'A tennis ball' },
]

// The top of the page: the machine, with what goes in and what comes out
// beside it. Then the recordings. One pause button covers both.
export function ScanRuns() {
  return (
    <Clips>
      <figure className="sm-wide">
        <div className="ex-lead">
          <img
            className="ex-media"
            src={`${DIR}/setup.jpg`}
            width={1800}
            height={1125}
            alt="The RC excavator with a camera in place of its bucket, beside its breadboard controller, across from a white hard hat ringed by printed markers"
            fetchPriority="high"
          />
          <img className="ex-media" src={`${DIR}/gong1.jpg`} width={640} height={480} alt="A small gong in a wooden stand on the floor, with the detected markers outlined in red" />
          <Clip dir={DIR} name="gong-cad" width={480} height={360} label="CAD model of the same gong and stand, turning" />
        </div>
        <figcaption className="sm-cap">The excavator with its camera, one of the photos of a gong, and the CAD model made from them.</figcaption>
      </figure>
      <figure className="sm-wide">
        <Clip dir={DIR} name="wall" width={1440} height={840} label="Grid of 63 camera recordings, each circling an object on the floor surrounded by printed markers" />
        <ul className="ex-row ex-row--3">
          {OBJECTS.map((o) => (
            <li key={o.name}>
              <Clip dir={DIR} name={o.name} width={480} height={360} label={`${o.what}, seen from the excavator as it drives around`} />
              <p>{o.what}</p>
            </li>
          ))}
        </ul>
        <figcaption className="sm-cap">
          What the excavator’s camera saw: 63 hand-driven runs, 40,792 frames, sped up. Three of them larger below the grid.
        </figcaption>
      </figure>
    </Clips>
  )
}

const BUILD = [
  { src: 'tx-stock', alt: 'The yellow toy transmitter opened up, showing its green circuit board, thumbsticks and buttons', what: 'The stock transmitter, opened up' },
  { src: 'tx-wired', alt: 'The bare transmitter board with wires running to an ESP32 on a breadboard', what: 'The same board, wired to an ESP32' },
  { src: 'pi', alt: 'A Raspberry Pi board fixed to the side of the excavator, with a USB cable plugged in', what: 'The Raspberry Pi that carries the camera feed' },
]

export function BuildPhotos() {
  return (
    <ul className="sm-wide ex-row ex-row--3">
      {BUILD.map((b) => (
        <li key={b.src}>
          <img className="ex-media" src={`${DIR}/${b.src}.jpg`} width={960} height={720} alt={b.alt} loading="lazy" />
          <p>{b.what}</p>
        </li>
      ))}
    </ul>
  )
}

// Each scan reads left to right: camera frames in, model out.
const SCANS = [
  {
    name: 'Water bottle',
    note: 'Three of the frames, and the model that came out. The red squares are 60 mm markers, which set the scale. A teammate’s tool gives the frames to a vision model, which writes the part as a FreeCAD script.',
    frames: [
      { src: 'key1', alt: 'Water bottle on the floor, with the detected markers outlined in red' },
      { src: 'key2', alt: 'The same bottle from another angle' },
      { src: 'key3', alt: 'The same bottle from a third angle' },
    ],
    cad: { src: 'cad', alt: 'CAD model of the bottle, turning' },
  },
  {
    name: 'Miniature gong',
    note: 'Sixteen frames went in. Heights and widths were estimated from the photos; depths that no frame showed clearly are guesses.',
    frames: [
      { src: 'gong1', alt: 'Small gong hanging in a wooden stand, with markers on the floor around it' },
      { src: 'gong2', alt: 'The same gong seen almost edge-on' },
      { src: 'gong3', alt: 'The same gong from the other side' },
    ],
    cad: { src: 'gong-cad', alt: 'CAD model of the gong and its stand, turning' },
  },
]

const PARTS = [
  { src: 'excavator-cad', what: 'Another excavator' },
  { src: 'drill-cad', what: 'Power drill' },
  { src: 'pliers-cad', what: 'Pliers' },
  { src: 'bottle-cad', what: 'Navy bottle' },
  { src: 'tape-cad', what: 'Electrical tape' },
]

export function FramesToCad() {
  return (
    <div className="sm-wide ex-fig">
      <Clips>
        {SCANS.map((s) => (
          <figure key={s.name} className="ex-scan">
            <ul className="ex-row ex-row--4">
              {s.frames.map((f) => (
                <li key={f.src}>
                  <img className="ex-media" src={`${DIR}/${f.src}.jpg`} width={640} height={480} alt={f.alt} loading="lazy" />
                </li>
              ))}
              <li>
                <Clip dir={DIR} name={s.cad.src} width={480} height={360} label={s.cad.alt} />
              </li>
            </ul>
            <figcaption>
              <p className="sb-steps__title">{s.name}</p>
              <p className="sm-cap">{s.note}</p>
            </figcaption>
          </figure>
        ))}
        <figure className="ex-scan">
          <ul className="ex-row ex-row--3 ex-row--parts">
            {PARTS.map((p) => (
              <li key={p.src}>
                <Clip dir={DIR} name={p.src} width={480} height={360} label={`CAD model: ${p.what}, turning`} />
                <p>{p.what}</p>
              </li>
            ))}
          </ul>
          <figcaption className="sm-cap">
            Five more models my teammate made with the same tool. Some were photographed by hand.
          </figcaption>
        </figure>
      </Clips>
    </div>
  )
}
