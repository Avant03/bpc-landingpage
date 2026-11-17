'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

type Testimonial = {
  quote: string
  name: string
  title: string
  image: string
}

const testimonialsRow1: Testimonial[] = [
  {
    quote: 'Sejak les di BPC, saya lebih paham pelajaran dan berhasil meraih peringkat tertinggi satu angkatan berkat tutor yang suportif dan membantu.',
    name: 'Davenia Anwara',
    title: 'Putri Anak Indonesia 2023',
    image: '/images/Davenia.png',
  },
  {
    quote: 'Dulu nilai saya rendah dan membuat stres. Setelah les di BPC, saya mulai paham konsepnya berkat tutor yang seru. Lalu akhirnya menjadi juara 1.',
    name: 'Raditya Hadi',
    title: 'SMAN 75 Jakarta',
    image: '/images/Raditya.png',
  },
  {
    quote: 'Alhamdulillah sejak belajar di BPC, nilaiku semakin bagus dan meningkat. Saat AAT kemarin, BPC juga sangat membantu dengan konsultasi di luar jam les.',
    name: 'Nafisa Syalika',
    title: 'SMPN 52 Jakarta',
    image: '/images/Nafisa.png',
  },
  {
    quote: 'Les di BPC terasa seperti rumah kedua. Tutornya ramah, sopan, dan seperti kakak sendiri. Nilaiku juga semakin naik semenjak les di BPC.',
    name: 'Dianka Afiqah',
    title: 'SDN CBS 03 Pagi',
    image: '/images/Dianka.png',
  },
]

const testimonialsRow2: Testimonial[] = [
  {
    quote: 'Sejak belajar di BPC, pemahaman materi saya meningkat pesat. Tutornya sabar dan mudah dipahami. Suasana belajar juga nyaman dan mendukung.',
    name: 'Bahrul Ulum AlFajri',
    title: 'MTsN 42 Jakarta',
    image: '/images/Bahrul.png',
  },
  {
    quote: 'Dulu nilai saya rendah dan membuat stres. Setelah les di BPC, saya mulai paham konsepnya berkat tutor yang seru. Lalu akhirnya menjadi juara 1.',
    name: 'Raditya Hadi',
    title: 'SMAN 75 Jakarta',
    image: '/images/Raditya.png',
  },
  {
    quote: 'Les di BPC terasa seperti rumah kedua. Tutornya ramah, sopan, dan seperti kakak sendiri. Nilaiku juga semakin naik semenjak les di BPC.',
    name: 'Dianka Afiqah',
    title: 'SDN CBS 03 Pagi',
    image: '/images/Dianka.png',
  },
  {
    quote: 'Sejak les di BPC, saya lebih paham pelajaran dan berhasil meraih peringkat tertinggi satu angkatan berkat tutor yang suportif dan membantu.',
    name: 'Davenia Anwara',
    title: 'Putri Anak Indonesia 2023',
    image: '/images/Davenia.png',
  },
]

const testimonialsRow3: Testimonial[] = [
  {
    quote: 'Alhamdulillah sejak belajar di BPC, nilaiku semakin bagus dan meningkat. Saat AAT kemarin, BPC juga sangat membantu dengan konsultasi di luar jam les.',
    name: 'Nafisa Syalika',
    title: 'SMPN 52 Jakarta',
    image: '/images/Nafisa.png',
  },
  {
    quote: 'Sejak belajar di BPC, pemahaman materi saya meningkat pesat. Tutornya sabar dan mudah dipahami. Suasana belajar juga nyaman dan mendukung.',
    name: 'Bahrul Ulum AlFajri',
    title: 'MTsN 42 Jakarta',
    image: '/images/Bahrul.png',
  },
  {
    quote: 'Sejak les di BPC, saya lebih paham pelajaran dan berhasil meraih peringkat tertinggi satu angkatan berkat tutor yang suportif dan membantu.',
    name: 'Davenia Anwara',
    title: 'Putri Anak Indonesia 2023',
    image: '/images/Davenia.png',
  },
  {
    quote: 'Les di BPC terasa seperti rumah kedua. Tutornya ramah, sopan, dan seperti kakak sendiri. Nilaiku juga semakin naik semenjak les di BPC.',
    name: 'Dianka Afiqah',
    title: 'SDN CBS 03 Pagi',
    image: '/images/Dianka.png',
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimoni" className="relative scroll-mt-24 bg-bpc-cream py-20 sm:py-32 lg:py-48 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-10 sm:mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-bpc-navy">
            Apa yang Mereka <span className="text-orange-400">Katakan?</span>
          </h2>
        </motion.div>
      </div>

      <div className="relative w-full flex flex-col gap-5">
        {/* Gradient Fade Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-44 bg-gradient-to-r from-bpc-cream dark:from-[#182236] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-44 bg-gradient-to-l from-bpc-cream dark:from-[#182236] to-transparent z-10 pointer-events-none" />

        <MarqueeRow items={testimonialsRow1} direction="left" />
        <MarqueeRow items={testimonialsRow2} direction="right" />
        <MarqueeRow items={testimonialsRow3} direction="left" />
      </div>
    </section>
  )
}

function MarqueeRow({
  items,
  direction,
}: {
  items: Testimonial[]
  direction: 'left' | 'right'
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const offsetRef = useRef(0)
  const setWidthRef = useRef(0)
  const pausedRef = useRef(false)
  const draggingRef = useRef(false)
  const dragStart = useRef({ x: 0, offset: 0 })
  const [hovered, setHovered] = useState(false)

  // Only this row pauses while hovered; other rows keep moving
  useEffect(() => {
    pausedRef.current = hovered
  }, [hovered])

  // Measure one set width (content is triplicated)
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

  // Seamless auto-scroll loop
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
    const speed = 45 // px per second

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
        offsetRef.current += (direction === 'left' ? -1 : 1) * speed * delta
        wrap()
        applyTransform()
      }

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [direction])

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
        className="flex w-max gap-5 py-2 select-none cursor-grab active:cursor-grabbing will-change-transform"
      >
        {[...items, ...items, ...items].map((item, index) => (
          <TestimonialCard key={index} item={item} />
        ))}
      </div>
    </div>
  )
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <div className="w-[290px] sm:w-[400px] flex flex-col justify-between rounded-[24px] sm:rounded-[32px] bg-white p-6 sm:p-8 border border-stone-100 shadow-xl shadow-black/[0.04] transition-colors hover:border-orange-400/20 whitespace-normal">
      <p className="text-base leading-relaxed text-bpc-slate mb-8">
        {item.quote}
      </p>

      <div className="flex items-center gap-4">
        <div className="relative h-14 w-14 rounded-full overflow-hidden bg-stone-100 border-2 border-white shadow-md flex-shrink-0">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            draggable={false}
          />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="font-bold text-bpc-navy text-lg">{item.name}</span>
          <span className="text-sm text-stone-500 mt-1 font-medium">{item.title}</span>
        </div>
      </div>
    </div>
  )
}
