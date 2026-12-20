'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Testimonial video player.
 *
 * Deliberately not the browser's native controls: Chromium ignores
 * controlsList="nofullscreen" and still draws the fullscreen button, and
 * Firefox ignores controlsList entirely. The only reliable way to leave
 * fullscreen and picture-in-picture off the player is to draw the control
 * bar ourselves, so that is what this does. The video element keeps
 * disablePictureInPicture and the controlsList hints anyway as a second
 * layer, and the context menu is suppressed so neither comes back through
 * a right click.
 */

const MP4 =
  'https://files.leadconnectorhq.com/file/6b26bec52bf665335949e84e/how-mike-walker-helps-founders-get-unstuck.mp4'

function fmt(s: number) {
  if (!isFinite(s)) return '0:00'
  const t = Math.floor(s)
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
}

export default function VideoTestimonial() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const toggle = useCallback(() => {
    const v = ref.current
    if (!v) return
    if (v.paused) void v.play()
    else v.pause()
  }, [])

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onTime = () => setTime(v.currentTime)
    const onMeta = () => setDuration(v.duration)
    const onVolume = () => setMuted(v.muted)
    const noMenu = (e: Event) => e.preventDefault()
    v.addEventListener('play', onPlay)
    v.addEventListener('pause', onPause)
    v.addEventListener('ended', onPause)
    v.addEventListener('timeupdate', onTime)
    v.addEventListener('loadedmetadata', onMeta)
    v.addEventListener('volumechange', onVolume)
    v.addEventListener('contextmenu', noMenu)
    return () => {
      v.removeEventListener('play', onPlay)
      v.removeEventListener('pause', onPause)
      v.removeEventListener('ended', onPause)
      v.removeEventListener('timeupdate', onTime)
      v.removeEventListener('loadedmetadata', onMeta)
      v.removeEventListener('volumechange', onVolume)
      v.removeEventListener('contextmenu', noMenu)
    }
  }, [])

  const pct = duration ? (time / duration) * 1000 : 0

  return (
    <div className="relative w-full max-w-[900px] mx-auto aspect-video bg-black rounded-md overflow-hidden group">
      <video
        ref={ref}
        playsInline
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload nofullscreen noremoteplayback"
        poster="/images/testimonials/alisha-poster.jpg"
        aria-label="Alisha Crafton on how Mike Walker helps founders get unstuck"
        onClick={toggle}
        className="block w-full h-full object-cover"
      >
        <source src={MP4} type="video/mp4" />
        <p className="text-white/70 p-5">
          Your browser cannot play this video.{' '}
          <a href={MP4} className="text-[#FF5833] underline">
            Open it directly
          </a>
          .
        </p>
      </video>

      {/* Centre play button, hidden once running */}
      <button
        type="button"
        onClick={toggle}
        aria-label="Play video"
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[76px] h-[76px] rounded-full bg-[#FF5833] text-white grid place-items-center shadow-lg transition-all duration-200 hover:scale-105 ${
          playing ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current ml-1" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </button>

      {/* Control bar: visible while paused, on hover, and on keyboard focus */}
      <div
        className={`absolute inset-x-0 bottom-0 flex items-center gap-3 px-4 py-3 bg-gradient-to-t from-black/85 to-transparent transition-opacity duration-200 ${
          playing ? 'opacity-0 group-hover:opacity-100 focus-within:opacity-100' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause' : 'Play'}
          className="shrink-0 text-white hover:text-[#FF5833] transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
            {playing ? <path d="M6 5h4v14H6zm8 0h4v14h-4z" /> : <path d="M8 5v14l11-7z" />}
          </svg>
        </button>

        <span className="shrink-0 text-xs text-white/90 tabular-nums">
          {fmt(time)} / {fmt(duration)}
        </span>

        <input
          type="range"
          min={0}
          max={1000}
          step={1}
          value={pct}
          aria-label="Seek"
          onChange={(e) => {
            const v = ref.current
            if (v && duration) v.currentTime = (Number(e.target.value) / 1000) * duration
          }}
          className="vt-seek flex-1 min-w-10 h-1 rounded-full appearance-none bg-white/30 cursor-pointer outline-none"
        />

        <button
          type="button"
          onClick={() => {
            const v = ref.current
            if (v) v.muted = !v.muted
          }}
          aria-label={muted ? 'Unmute' : 'Mute'}
          className="shrink-0 text-white hover:text-[#FF5833] transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
            {muted ? (
              <path d="M16.5 12c0-1.8-1-3.3-2.5-4v2.2l2.5 2.5v-.7zM4.3 3L3 4.3 7.7 9H3v6h4l5 5v-6.7l4.3 4.3c-.7.5-1.4.9-2.3 1.2v2.1c1.4-.3 2.7-.9 3.8-1.8l2 2 1.3-1.3L4.3 3zM12 4L9.9 6.1 12 8.2V4z" />
            ) : (
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.8-1-3.3-2.5-4v8c1.5-.7 2.5-2.2 2.5-4z" />
            )}
          </svg>
        </button>
      </div>

    </div>
  )
}
