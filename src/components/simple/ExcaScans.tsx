import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

// Camera footage from the EXCA-Scan recording runs (public/projects/excascan).
// All of it was recorded while a person drove the excavator.

const DIR = '/projects/excascan'

// Muted looping clips that play only while on screen, with one pause button
// for the group. Visitors who ask for reduced motion start paused.
function Clips({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  useEffect(() => {
    const videos = [...(box.current?.querySelectorAll('video') ?? [])]
    if (!playing) {
      videos.forEach((v) => v.pause())
      return
    }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      }
    })
    videos.forEach((v) => io.observe(v))
    return () => io.disconnect()
  }, [playing])

  return (
    <div ref={box}>
      {children}
      <button type="button" className="sm-btn" onClick={() => setPlaying(!playing)}>
        {playing ? 'Pause' : 'Play'}
      </button>
    </div>
  )
}

function Clip({ name, label, width, height }: { name: string; label: string; width: number; height: number }) {
  return (
    <video
      className="ex-media"
      src={`${DIR}/${name}.mp4`}
      poster={`${DIR}/${name}.jpg`}
      width={width}
      height={height}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
    />
  )
}

const OBJECTS = [
  { name: 'controller', what: 'An RC controller' },
  { name: 'hardhat', what: 'A hard hat' },
  { name: 'ball', what: 'A tennis ball' },
]

export function ScanRuns() {
  return (
    <figure className="sm-wide">
      <Clips>
        <Clip name="wall" width={1440} height={840} label="Grid of 63 camera recordings, each circling an object on the floor surrounded by printed markers" />
        <ul className="ex-row ex-row--3">
          {OBJECTS.map((o) => (
            <li key={o.name}>
              <Clip name={o.name} width={480} height={360} label={`${o.what}, seen from the excavator as it drives around`} />
              <p>{o.what}</p>
            </li>
          ))}
        </ul>
      </Clips>
      <figcaption className="sm-cap">
        What the excavator’s camera saw: 63 hand-driven runs, 40,792 frames, sped up. Three of them larger below the grid.
      </figcaption>
    </figure>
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
  { src: 'excavator-cad', what: 'The RC excavator' },
  { src: 'drill-cad', what: 'Power drill' },
  { src: 'pliers-cad', what: 'Pliers' },
  { src: 'chips-cad', what: 'Chip bag' },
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
                <Clip name={s.cad.src} width={480} height={360} label={s.cad.alt} />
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
                <Clip name={p.src} width={480} height={360} label={`CAD model: ${p.what}, turning`} />
                <p>{p.what}</p>
              </li>
            ))}
          </ul>
          <figcaption className="sm-cap">
            Six more models my teammate made with the same tool. Some, including the excavator itself, were photographed by hand.
          </figcaption>
        </figure>
      </Clips>
    </div>
  )
}
