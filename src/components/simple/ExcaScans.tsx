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

export function FramesToCad() {
  return (
    <figure className="sm-wide ex-fig">
      <Clips>
        <ul className="ex-row ex-row--4">
          {[1, 2, 3].map((n) => (
            <li key={n}>
              <img className="ex-media" src={`${DIR}/key${n}.jpg`} width={640} height={480} alt={`Camera frame ${n} of a blue water bottle, with the detected markers outlined in red`} loading="lazy" />
            </li>
          ))}
          <li>
            <Clip name="cad" width={480} height={360} label="The finished CAD model of the bottle, turning" />
          </li>
        </ul>
      </Clips>
      <figcaption className="sm-cap">
        Three of the frames, and the model that came out. The red squares are 60 mm markers, which set the scale. A teammate’s tool gives the
        frames to a vision model, which writes the part as a FreeCAD script.
      </figcaption>
    </figure>
  )
}
