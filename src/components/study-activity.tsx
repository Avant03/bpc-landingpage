'use client'

import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const photos = [
  '/images/1.png',
  '/images/2.png',
  '/images/3.png',
  '/images/4.png',
  '/images/5.png',
  '/images/6.png',
]

const rawTiles = Array.from({ length: 27 }, (_, i) => photos[i % photos.length])
const loopTiles = [...rawTiles, ...rawTiles, ...rawTiles]

export default function StudyActivitySection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const offsetRef = useRef(0)
  const setWidthRef = useRef(0)
  const pausedRef = useRef(false)
  const draggingRef = useRef(false)
  const dragStart = useRef({ x: 0, offset: 0 })
  const [hovered, setHovered] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    pausedRef.current = hovered
  }, [hovered])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const measure = () => {
      setWidthRef.current = el.scrollWidth / 3
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    window.addEventListener('resize', measure)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      el.style.transform = 'translate3d(0, 0, 0)'
      return
    }

    let frame = 0
    let last = performance.now()
    const speed = 40

    const applyTransform = () => {
      el.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`
    }

    const wrap = () => {
      const setWidth = setWidthRef.current
      if (!setWidth) return
      while (offsetRef.current <= -setWidth) offsetRef.current += setWidth
      while (offsetRef.current > 0) offsetRef.current -= setWidth
    }

    const tick = (now: number) => {
      const delta = (now - last) / 1000
      last = now

      if (!pausedRef.current && !draggingRef.current) {
        offsetRef.current += speed * delta
        wrap()
        
        // Update transform
        el.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`

        // Update progress bar based on offset within one setWidth
        const setWidth = setWidthRef.current
        if (setWidth > 0) {
          const progress = Math.abs(offsetRef.current % setWidth) / setWidth
          setScrollProgress(progress)
        }
      }

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current
    if (!el) return
    draggingRef.current = true
    dragStart.current = { x: event.clientX, offset: offsetRef.current }
    el.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    const el = trackRef.current
    if (!el) return

    offsetRef.current = dragStart.current.offset + (event.clientX - dragStart.current.x)

    const setWidth = setWidthRef.current
    if (setWidth) {
      while (offsetRef.current <= -setWidth) offsetRef.current += setWidth
      while (offsetRef.current > 0) offsetRef.current -= setWidth
    }

    el.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`

    if (setWidth > 0) {
      const progress = Math.abs(offsetRef.current % setWidth) / setWidth
      setScrollProgress(progress)
    }
  }

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current
    if (!el) return
    draggingRef.current = false
    if (el.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <section className="relative bg-bpc-cream py-20 sm:py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-10 sm:mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="text-4xl font-bold tracking-tight text-bpc-navy sm:text-5xl">
            Kegiatan Belajar <span className="text-orange-400">di BPC</span>
          </h2>
        </motion.div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="rounded-[24px] sm:rounded-[32px] border border-gray-200 bg-white p-4 sm:p-10 relative">
          <div className="relative flex overflow-hidden">
            <div
              ref={trackRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => {
                setHovered(false)
                draggingRef.current = false
              }}
              style={{ touchAction: 'pan-y' }}
              className="grid grid-flow-col grid-rows-3 h-[430px] sm:h-[620px] gap-4 sm:gap-6 w-max select-none cursor-grab active:cursor-grabbing will-change-transform"
            >
              {loopTiles.map((src, index) => (
                <div
                  key={index}
                  className="relative w-[240px] sm:w-[380px] h-full sm:h-[190px] overflow-hidden rounded-[18px] sm:rounded-[24px] bg-stone-100 flex-shrink-0"
                >
                  <img
                    src={src}
                    alt="Kegiatan belajar di BPC"
                    className="h-full w-full object-cover pointer-events-none"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-5 sm:mt-8 flex items-center justify-center">
            <div className="h-1.5 w-48 sm:w-64 rounded-full bg-stone-100 overflow-hidden relative">
              <div
                className="absolute top-0 bottom-0 bg-orange-400 rounded-full transition-all duration-75"
                style={{
                  width: '30%',
                  left: `${scrollProgress * 70}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
