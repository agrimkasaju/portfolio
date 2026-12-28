import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const InfoIcon = ({ className }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="10" />
    <path strokeLinecap="round" d="M12 16v-4M12 8h.01" />
  </svg>
)

/**
 * Lazy-loaded, viewport-aware project demo video with accessible Lightbox Modal.
 */
const ProjectMedia = ({
  media,
  title,
  isLightboxOpen,
  onOpenLightbox,
  onCloseLightbox
}) => {
  const videoRef = useRef(null)
  const triggerRef = useRef(null)
  const closeBtnRef = useRef(null)
  const isVisibleRef = useRef(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const prefersReducedMotionRef = useRef(prefersReducedMotion)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => {
      prefersReducedMotionRef.current = e.matches
      setPrefersReducedMotion(e.matches)
    }
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    let sourcesLoaded = false

    const loadSources = () => {
      if (sourcesLoaded) return
      const sources = video.querySelectorAll('source[data-src]')
      sources.forEach((source) => {
        source.src = source.dataset.src
        source.removeAttribute('data-src')
      })
      video.load()
      sourcesLoaded = true
    }

    const syncPlayback = () => {
      if (!sourcesLoaded) return
      if (isVisibleRef.current && !document.hidden && !prefersReducedMotion) {
        const playPromise = video.play()
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {})
        }
      } else {
        video.pause()
      }
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadSources()
            syncPlayback()
            loadObserver.disconnect()
          }
        })
      },
      { rootMargin: '300px 0px' }
    )

    const playObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting
          syncPlayback()
        })
      },
      { threshold: 0.01 }
    )

    loadObserver.observe(video)
    playObserver.observe(video)

    const handleVisibilityChange = () => {
      syncPlayback()
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      loadObserver.disconnect()
      playObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [prefersReducedMotion, media.webm, media.mp4])

  useEffect(() => {
    if (!isLightboxOpen) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCloseLightbox()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isLightboxOpen, onCloseLightbox])

  useEffect(() => {
    if (!isLightboxOpen) return undefined

    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevScrollbarGutter = document.documentElement.style.scrollbarGutter
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    document.documentElement.style.scrollbarGutter = 'auto'
    const inlineVideo = videoRef.current
    inlineVideo?.pause()
    closeBtnRef.current?.focus()

    const triggerEl = triggerRef.current
    return () => {
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
      document.documentElement.style.scrollbarGutter = prevScrollbarGutter
      if (isVisibleRef.current && !document.hidden && !prefersReducedMotionRef.current) {
        const playPromise = inlineVideo?.play()
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {})
        }
      }
      triggerEl?.focus()
    }
  }, [isLightboxOpen])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={onOpenLightbox}
        aria-label={`Expand ${title} demo video`}
        className="group relative block w-full overflow-hidden rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        style={{ aspectRatio: `${media.width} / ${media.height}` }}
      >
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={media.poster}
          width={media.width}
          height={media.height}
          aria-label={media.alt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        >
          <source data-src={media.webm} type="video/webm" />
          <source data-src={media.mp4} type="video/mp4" />
        </video>

        {media.badge && (
          <span className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded border border-amber-400/40 bg-zinc-950/85 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-amber-200 backdrop-blur-xs">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span>{media.badge}</span>
          </span>
        )}

        <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded border border-white/20 bg-zinc-950/80 px-2 py-1 text-[11px] font-mono text-zinc-100 opacity-85 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
          <svg
            aria-hidden="true"
            className="h-3 w-3"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
          <span>Expand</span>
        </span>
      </button>

      {media.note && (
        <p className="mt-2 flex items-start gap-1.5 rounded border border-amber-500/30 bg-amber-50/80 dark:bg-amber-950/30 px-2.5 py-1.5 text-[11px] leading-snug text-amber-950 dark:text-amber-200/90">
          <InfoIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>{media.note}</span>
        </p>
      )}

      {isLightboxOpen && typeof document !== 'undefined' && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} demo`}
          onClick={onCloseLightbox}
          className="fixed inset-0 z-[100] flex h-dvh w-screen items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded border border-zinc-700 bg-zinc-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-2.5 pr-4">
                <span className="text-xs font-mono font-semibold text-zinc-100 truncate">
                  {title}
                </span>
                {media.badge && (
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-amber-400/40 bg-amber-950/60 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-amber-200">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span>{media.badge}</span>
                  </span>
                )}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onCloseLightbox}
                aria-label="Close demo lightbox"
                className="inline-flex h-7 w-7 items-center justify-center rounded border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white transition-colors"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center bg-black">
              <video
                controls
                autoPlay
                loop
                playsInline
                poster={media.poster}
                width={media.width}
                height={media.height}
                className="h-auto max-h-[80vh] w-full object-contain"
              >
                <source src={media.webm} type="video/webm" />
                <source src={media.mp4} type="video/mp4" />
              </video>
            </div>

            {media.note && (
              <div className="flex items-center gap-2 border-t border-zinc-800 bg-zinc-900/90 px-4 py-2 text-xs text-amber-200/90">
                <InfoIcon className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>{media.note}</span>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  )
}

export default ProjectMedia
