import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

// Muted looping clips that play only while on screen, with one pause button
// for the group. Visitors who ask for reduced motion start paused.
export function Clips({ children }: { children: ReactNode }) {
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

export function Clip({ dir, name, label, width, height }: { dir: string; name: string; label: string; width: number; height: number }) {
  return (
    <video
      className="ex-media"
      src={`${dir}/${name}.mp4`}
      poster={`${dir}/${name}.jpg`}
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
