import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

// Interactive pieces of the Stair Master case study. Everything here is
// drawn from data: the climb is a recorded rollout of the final policy in
// MuJoCo on the scanned staircase (public/projects/stairmaster-climb.json),
// and the dot grids are the 100-try test results. Nothing runs during the
// build-time prerender: canvases only draw once the page is in a browser.


interface Climb {
  fps: number
  pts: string[]
  stairs: { fronts: number[]; tops: number[]; deckEnd: number }
  f: number[][]
}

type V3 = [number, number, number]

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Size a canvas to its CSS box at device resolution; returns the 2D context
// already scaled so drawing code can work in CSS pixels.
function fit(c: HTMLCanvasElement) {
  const r = c.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = Math.round(r.width * dpr)
  const h = Math.round(r.height * dpr)
  if (c.width !== w || c.height !== h) {
    c.width = w
    c.height = h
  }
  const g = c.getContext('2d')!
  g.setTransform(dpr, 0, 0, dpr, 0, 0)
  return { g, w: r.width, h: r.height }
}

function useInView<T extends Element>(ref: React.RefObject<T | null>, margin = '0px') {
  const [seen, setSeen] = useState(false)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting)
        if (e.isIntersecting) setSeen(true)
      },
      { rootMargin: margin }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin])
  return { seen, visible }
}

/* ------------------------------------------------------------------ */
/* The climb                                                           */
/* ------------------------------------------------------------------ */

const X0 = -1.0
const X1 = 4.95
const Z0 = -0.3
const Z1 = 3.6

function stepAt(x: number, fronts: number[]) {
  let n = 0
  for (const f of fronts) if (x > f + 0.08) n++
  return n
}

export function ClimbFigure() {
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [data, setData] = useState<Climb | null>(null)
  const [frame, setFrame] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [mode, setMode] = useState<'live' | 'exposure'>('live')
  const { visible } = useInView(wrap, '200px')
  const frameRef = useRef(0)

  useEffect(() => {
    let off = false
    fetch('/projects/stairmaster-climb.json')
      .then((r) => r.json())
      .then((d: Climb) => {
        if (off) return
        setData(d)
        if (reduceMotion()) {
          setPlaying(false)
          setMode('exposure')
          setFrame(d.f.length - 1)
          frameRef.current = d.f.length - 1
        }
      })
      .catch(() => {})
    return () => {
      off = true
    }
  }, [])

  // Advance time while playing and on screen. The last second holds the
  // robot standing on the top platform, then it loops.
  useEffect(() => {
    if (!data || !playing || !visible) return
    let raf = 0
    let last = performance.now()
    const n = data.f.length
    const hold = data.fps * 1.5
    const tick = (now: number) => {
      // rAF timestamps can be slightly older than performance.now() at
      // start, so clamp to avoid a negative first step.
      const dt = Math.max(0, Math.min(0.1, (now - last) / 1000))
      last = now
      let f = Math.max(0, frameRef.current + dt * data.fps)
      if (f >= n - 1 + hold) f = 0
      frameRef.current = f
      setFrame(f)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [data, playing, visible])

  // Draw.
  useEffect(() => {
    const c = canvas.current
    if (!c || !data) return
    const draw = () => {
      const { g, w, h } = fit(c)
      if (w < 48 || h < 48) return // not laid out yet
      const css = getComputedStyle(c)
      const INK = css.getPropertyValue('--ink')
      const MUTE = css.getPropertyValue('--muted')
      const SIG = css.getPropertyValue('--signal')
      const n = data.f.length
      const fr = Math.min(frame, n - 1)
      const s = Math.min((w - 24) / (X1 - X0), (h - 24) / (Z1 - Z0))
      const ox = (w - s * (X1 - X0)) / 2 - s * X0
      const oz = (h + s * (Z1 - Z0)) / 2 + s * Z0
      const P = (x: number, z: number): [number, number] => [ox + s * x, oz - s * z]
      const I = Object.fromEntries(data.pts.map((k, i) => [k, i]))
      const get = (f: number, k: string): V3 => {
        const k0 = Math.max(0, Math.min(n - 1, Math.floor(f)))
        const a = data.f[k0]
        const b = data.f[Math.min(n - 1, k0 + 1)]
        const t = Math.max(0, Math.min(1, f - k0))
        const i = I[k] * 3
        return [0, 1, 2].map((j) => (a[i + j] * (1 - t) + b[i + j] * t) / 1000) as V3
      }

      g.clearRect(0, 0, w, h)

      // Metre grid, like a lab backdrop.
      g.lineWidth = 1
      for (let x = -1; x <= 5.001; x += 0.25) {
        const [px] = P(x, 0)
        g.strokeStyle = `rgba(255,255,255,${Math.abs(x % 1) < 1e-6 ? 0.07 : 0.03})`
        g.beginPath()
        g.moveTo(Math.round(px) + 0.5, 0)
        g.lineTo(Math.round(px) + 0.5, h)
        g.stroke()
      }
      for (let z = -0.25; z <= 3.75; z += 0.25) {
        const [, pz] = P(0, z)
        g.strokeStyle = `rgba(255,255,255,${Math.abs(z % 1) < 1e-6 ? 0.07 : 0.03})`
        g.beginPath()
        g.moveTo(0, Math.round(pz) + 0.5)
        g.lineTo(w, Math.round(pz) + 0.5)
        g.stroke()
      }

      // Stair profile from the scan, with each riser labelled in cm.
      const { fronts, tops, deckEnd } = data.stairs
      const pel = get(fr, 'pel')
      const reached = stepAt(pel[0], fronts)
      g.lineWidth = 2
      g.strokeStyle = INK
      g.beginPath()
      g.moveTo(...P(X0, 0))
      fronts.forEach((x, i) => {
        const prev = i ? tops[i - 1] : 0
        const next = i + 1 < fronts.length ? fronts[i + 1] : x + 0.25
        g.lineTo(...P(x, prev))
        g.lineTo(...P(x, tops[i]))
        g.lineTo(...P(next, tops[i]))
      })
      g.stroke()
      // The platform at the top was added by us: the scan stops there.
      g.setLineDash([5, 6])
      g.strokeStyle = 'rgba(245,243,238,0.45)'
      g.beginPath()
      g.moveTo(...P(fronts[fronts.length - 1] + 0.25, tops[tops.length - 1]))
      g.lineTo(...P(deckEnd, tops[tops.length - 1]))
      g.stroke()
      g.setLineDash([])

      const small = Math.max(10, Math.min(13, s * 0.075))
      g.font = `${small}px ${css.fontFamily}`
      g.textAlign = 'right'
      g.textBaseline = 'middle'
      fronts.forEach((x, i) => {
        const prev = i ? tops[i - 1] : 0
        const rise = Math.round((tops[i] - prev) * 1000) / 10
        const [px, py] = P(x, (prev + tops[i]) / 2)
        g.fillStyle = i < reached ? SIG : MUTE
        g.fillText(rise.toFixed(1), px - 6, py)
      })
      g.textAlign = 'left'
      g.fillStyle = MUTE
      {
        const [lx, ly] = P(0.98, tops[2])
        g.textAlign = 'center'
        g.fillText('landing', lx, ly + small * 1.1)
        const [tx, ty] = P((fronts[fronts.length - 1] + 0.25 + deckEnd) / 2 + 0.1, tops[tops.length - 1])
        g.fillText('added platform', tx, ty + small * 1.1)
        const [gx, gy] = P(-0.45, 0)
        g.fillText('floor', gx, gy + small * 1.1)
      }

      // One stick figure. Left side in ink, right side (the far side) muted.
      const figure = (f: number, alpha: number, width: number) => {
        const p = (k: string) => {
          const v = get(f, k)
          return P(v[0], v[2])
        }
        const seg = (a: [number, number], b: [number, number], col: string) => {
          g.strokeStyle = col
          g.beginPath()
          g.moveTo(...a)
          g.lineTo(...b)
          g.stroke()
        }
        g.globalAlpha = alpha
        g.lineWidth = width
        g.lineCap = 'round'
        const pv = get(f, 'pel')
        const ls = get(f, 'lsho')
        const rs = get(f, 'rsho')
        const sm: V3 = [(ls[0] + rs[0]) / 2, (ls[1] + rs[1]) / 2, (ls[2] + rs[2]) / 2]
        const d = [sm[0] - pv[0], sm[2] - pv[2]]
        const L = Math.hypot(d[0], d[1]) || 1
        const neck = P(sm[0], sm[2])
        const head = P(sm[0] + (d[0] / L) * 0.15, sm[2] + (d[1] / L) * 0.15)
        for (const [side, col] of [
          ['r', MUTE],
          ['l', INK],
        ] as const) {
          seg(p('pel'), p(side + 'hip'), col)
          seg(p(side + 'hip'), p(side + 'knee'), col)
          seg(p(side + 'knee'), p(side + 'ank'), col)
          const a = get(f, side + 'ank')
          seg(P(a[0] - 0.06, a[2] - 0.035), P(a[0] + 0.14, a[2] - 0.035), col)
          seg(neck, p(side + 'sho'), col)
          seg(p(side + 'sho'), p(side + 'elb'), col)
          seg(p(side + 'elb'), p(side + 'wri'), col)
        }
        seg(p('pel'), neck, INK)
        g.strokeStyle = INK
        g.beginPath()
        g.arc(head[0], head[1], 0.085 * s, 0, Math.PI * 2)
        g.stroke()
        g.globalAlpha = 1
      }

      // Ghosts: evenly spaced along the path the pelvis has travelled, like
      // a chronophotograph. "Live" keeps only the recent ones.
      const step = 0.3
      let dist = 0
      let nextMark = 0
      let prev = get(0, 'pel')
      const marks: number[] = []
      for (let f = 0; f <= fr; f++) {
        const v = get(f, 'pel')
        dist += Math.hypot(v[0] - prev[0], v[2] - prev[2])
        prev = v
        if (dist >= nextMark) {
          marks.push(f)
          nextMark += step
        }
      }
      const keep = mode === 'exposure' ? marks : marks.slice(-6)
      keep.forEach((f, i) => {
        const t = keep.length > 1 ? i / (keep.length - 1) : 1
        figure(f, mode === 'exposure' ? 0.1 + 0.42 * t ** 1.5 : 0.05 + 0.2 * t, 1.6)
      })

      // Pelvis trace.
      g.strokeStyle = SIG
      g.lineWidth = 2
      g.beginPath()
      for (let f = 0; f <= fr; f += 1) {
        const v = get(f, 'pel')
        const q = P(v[0], v[2])
        if (f === 0) g.moveTo(...q)
        else g.lineTo(...q)
      }
      g.stroke()

      figure(fr, 1, 2.6)
      const [cx, cy] = P(pel[0], pel[2])
      g.fillStyle = SIG
      g.beginPath()
      g.arc(cx, cy, 3.5, 0, Math.PI * 2)
      g.fill()
    }
    draw()
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [data, frame, mode])

  const n = data?.f.length ?? 1
  const fr = Math.min(frame, n - 1)
  const pel = data ? data.f[Math.max(0, Math.floor(fr))] : null
  const x = pel ? pel[0] / 1000 : 0
  const step = data ? stepAt(x, data.stairs.fronts) : 0
  const height = data ? (step ? data.stairs.tops[step - 1] : 0) : 0

  return (
    <figure className="sm-hero sm-wide" ref={wrap}>
      <div className="sm-hero__stage">
        <img
          className="sm-hero__still"
          src="/covers/stairmaster.svg"
          alt="Long-exposure drawing of the simulated robot climbing all eleven steps of the scanned staircase, with its hip height traced in orange"
          style={{ opacity: data ? 0 : 1 }}
        />
        <canvas ref={canvas} className="sm-hero__canvas" aria-hidden="true" />
      </div>
      <div className="sm-hero__bar">
        <button
          type="button"
          className="sm-btn"
          onClick={() => {
            if (!playing && frameRef.current >= n - 1) {
              frameRef.current = 0
              setFrame(0)
            }
            setPlaying(!playing)
          }}
          aria-label={playing ? 'Pause' : 'Play'}
          disabled={!data}
        >
          {playing ? 'Pause' : 'Play'}
        </button>
        <input
          className="sm-range"
          type="range"
          min={0}
          max={n - 1}
          step={1}
          value={Math.round(fr)}
          disabled={!data}
          aria-label="Time in the climb"
          onChange={(e) => {
            setPlaying(false)
            frameRef.current = Number(e.target.value)
            setFrame(Number(e.target.value))
          }}
          style={{ '--p': `${(fr / (n - 1)) * 100}%` } as CSSProperties}
        />
        <div className="sm-seg" role="group" aria-label="Drawing style">
          <button type="button" className={mode === 'live' ? 'is-on' : ''} onClick={() => setMode('live')}>
            Live
          </button>
          <button type="button" className={mode === 'exposure' ? 'is-on' : ''} onClick={() => setMode('exposure')}>
            Long exposure
          </button>
        </div>
      </div>
      <dl className="sm-readout" aria-live="off">
        <div>
          <dt>Time</dt>
          <dd>{data ? (fr / data.fps).toFixed(1) : '0.0'} s</dd>
        </div>
        <div>
          <dt>Step</dt>
          <dd>
            {step} <span className="sb-muted">of 11</span>
          </dd>
        </div>
        <div>
          <dt>Climbed</dt>
          <dd>{(height * 100).toFixed(0)} cm</dd>
        </div>
      </dl>
      <figcaption className="sm-cap">
        Every frame of the same run, redrawn from the MuJoCo joint positions as a side view. Numbers on the risers
        are the step heights measured from the phone scan, in cm. The colored line is the robot’s hips.
      </figcaption>
    </figure>
  )
}

/* ------------------------------------------------------------------ */
/* Real renders                                                        */
/* ------------------------------------------------------------------ */

const IMG = '/projects/stairmaster'

// The same frame of the same run, drawn by Unity and by MuJoCo. Drag (or
// use the arrow keys on) the handle to wipe between them.
export function RenderCompare() {
  const [pos, setPos] = useState(38)
  const box = useRef<HTMLDivElement>(null)
  const drag = useRef(false)
  const move = (clientX: number) => {
    const r = box.current?.getBoundingClientRect()
    if (!r) return
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)))
  }
  return (
    <figure className="sm-wide sm-compare-fig">
      <div
        className="sm-compare"
        ref={box}
        onPointerDown={(e) => {
          drag.current = true
          ;(e.target as Element).setPointerCapture?.(e.pointerId)
          move(e.clientX)
        }}
        onPointerMove={(e) => drag.current && move(e.clientX)}
        onPointerUp={() => (drag.current = false)}
        onPointerCancel={() => (drag.current = false)}
      >
        <img src={`${IMG}/mujoco-wide.webp`} alt="The robot halfway up the scanned staircase, drawn by MuJoCo" loading="lazy" draggable={false} />
        <img
          className="sm-compare__top"
          src={`${IMG}/unity-wide.webp`}
          alt="The same moment drawn by Unity"
          loading="lazy"
          draggable={false}
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />
        <span className="sm-compare__tag sm-compare__tag--l">Unity</span>
        <span className="sm-compare__tag sm-compare__tag--r">MuJoCo</span>
        <div
          className="sm-compare__handle"
          style={{ left: `${pos}%` }}
          role="slider"
          tabIndex={0}
          aria-label="Wipe between the Unity and MuJoCo pictures"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5))
            if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5))
          }}
        />
      </div>
      <figcaption className="sm-cap">
        One frame of the run, from the same camera, drawn twice. MuJoCo runs the physics. Unity draws the film.
      </figcaption>
    </figure>
  )
}

const SHOTS = [
  { key: 'follow-160', t: '3.2 s', what: 'First step' },
  { key: 'low-520', t: '10.4 s', what: 'Halfway up' },
  { key: 'front-640', t: '12.8 s', what: 'Top step' },
  { key: 'follow-840', t: '16.8 s', what: 'Standing at the top' },
]

export function ClimbStrip() {
  const [engine, setEngine] = useState<'unity' | 'mujoco'>('unity')
  return (
    <figure className="sm-wide sm-strip-fig">
      <div className="sm-strip-head">
        <div className="sm-seg" role="group" aria-label="Renderer">
          <button type="button" className={engine === 'unity' ? 'is-on' : ''} onClick={() => setEngine('unity')}>
            Unity
          </button>
          <button type="button" className={engine === 'mujoco' ? 'is-on' : ''} onClick={() => setEngine('mujoco')}>
            MuJoCo
          </button>
        </div>
      </div>
      <ol className="sm-strip">
        {SHOTS.map((s) => (
          <li key={s.key}>
            <div className="sm-strip__img">
              <img src={`${IMG}/unity-${s.key}.webp`} alt={`${s.what}, drawn by Unity`} loading="lazy" style={{ opacity: engine === 'unity' ? 1 : 0 }} />
              <img src={`${IMG}/mujoco-${s.key}.webp`} alt={`${s.what}, drawn by MuJoCo`} loading="lazy" style={{ opacity: engine === 'mujoco' ? 1 : 0 }} />
            </div>
            <p>
              <span className="sm-strip__t">{s.t}</span> {s.what}
            </p>
          </li>
        ))}
      </ol>
      <figcaption className="sm-cap">Four moments from one run of the final policy, all 11 steps, no falls.</figcaption>
    </figure>
  )
}

export function Crowd() {
  return (
    <figure className="sm-wide sm-crowd">
      <div className="sm-crowd__img">
        <img src={`${IMG}/crowd.webp`} width={2400} height={1013} alt="Hundreds of simulated robots on rows of practice staircases, rendered in Unity" loading="lazy" />
        <div className="sm-crowd__label">
          <p className="sm-num">16,384</p>
          <p>robots practicing at once on one NVIDIA H100, about 110,000 simulation steps a second</p>
        </div>
      </div>
      <figcaption className="sm-cap">
        Drawn in Unity: 384 recorded climbs by the finished policy, on practice stairs of different heights.
      </figcaption>
    </figure>
  )
}

/* ------------------------------------------------------------------ */
/* Results: 100 tries each                                             */
/* ------------------------------------------------------------------ */

interface Result {
  test: string
  before?: number
  after: number
  note?: string
}

// Scatter which of the 100 tries failed, so a grid doesn't read as a bar.
function failSet(passes: number, seed: number) {
  const idx = Array.from({ length: 100 }, (_, i) => i)
  let r = seed
  for (let i = 99; i > 0; i--) {
    r = (r * 16807) % 2147483647
    const j = r % (i + 1)
    ;[idx[i], idx[j]] = [idx[j], idx[i]]
  }
  return new Set(idx.slice(0, 100 - passes))
}

function DotGrid({ passes, seed, on, label }: { passes: number; seed: number; on: boolean; label: string }) {
  const fails = failSet(passes, seed)
  return (
    <div className="sm-dots" role="img" aria-label={`${label}: ${passes} of 100`}>
      {Array.from({ length: 100 }, (_, i) => (
        <span
          key={i}
          className={fails.has(i) ? 'is-fail' : 'is-pass'}
          style={{ transitionDelay: on ? `${i * 9}ms` : '0ms', opacity: on ? 1 : 0 }}
        />
      ))}
    </div>
  )
}

export function ResultGrids({ results }: { results: Result[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { seen } = useInView(ref, '-10% 0px')
  // Prerendered HTML shows the dots; they only animate in once JS runs.
  const [js, setJs] = useState(false)
  useEffect(() => setJs(true), [])
  const on = !js || seen
  return (
    <div className="sm-results" ref={ref}>
      <div className="sm-results__head" aria-hidden="true">
        <span />
        <span className="sb-muted">First version</span>
        <span className="sb-muted">Final</span>
      </div>
      {results.map((r, k) => (
        <div className="sm-row" key={r.test}>
          <p className="sm-row__test">
            {r.test}
            {r.note && <span className="sb-muted"> {r.note}</span>}
          </p>
          <div className="sm-row__cell">
            {r.before !== undefined ? (
              <>
                <DotGrid passes={r.before} seed={k * 31 + 7} on={on} label={`${r.test}, first version`} />
                <p className="sm-score sb-muted">{r.before}</p>
              </>
            ) : (
              <p className="sm-score sb-muted sm-na">new</p>
            )}
          </div>
          <div className="sm-row__cell">
            <DotGrid passes={r.after} seed={k * 31 + 11} on={on} label={`${r.test}, final`} />
            <p className="sm-score">{r.after}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Before / after bars for smoothness                                  */
/* ------------------------------------------------------------------ */

export function Smoothness({ rows }: { rows: { label: string; unit: string; before: number; after: number }[] }) {
  return (
    <div className="sm-bars">
      {rows.map((r) => {
        const max = Math.max(r.before, r.after)
        return (
          <div className="sm-bars__row" key={r.label}>
            <p className="sm-bars__label">{r.label}</p>
            <div className="sm-bars__track">
              <span className="sm-bars__b" style={{ width: `${(r.before / max) * 100}%` }}>
                <em>
                  {r.before} {r.unit}
                </em>
              </span>
              <span className="sm-bars__a" style={{ width: `${(r.after / max) * 100}%` }}>
                <em>
                  {r.after} {r.unit}
                </em>
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
