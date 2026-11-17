'use client'

import { motion } from 'framer-motion'
import { Ticket, Plus, Minus, X, Divide, Book, Pencil, Ruler, Orbit, FlaskConical, Hash, Triangle, Square, Circle } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'

const stats = [
  { value: 500, suffix: '+', label: 'Siswa Aktif' },
  { value: 300, suffix: '+', label: 'Siswa Berprestasi' },
  { value: 20, suffix: '+', label: 'Tutor Profesional' },
  { value: 5, suffix: '', label: 'Cabang' },
]

const floatingIcons = [
  { Icon: Plus, top: '15%', left: '8%', side: 'left', size: 30, delay: 0, duration: 6 },
  { Icon: Book, top: '30%', left: '15%', side: 'left', size: 34, delay: 1, duration: 7 },
  { Icon: Pencil, top: '45%', left: '6%', side: 'left', size: 28, delay: 2, duration: 8 },
  { Icon: FlaskConical, top: '60%', left: '12%', side: 'left', size: 32, delay: 1.5, duration: 6.5 },
  { Icon: Divide, top: '22%', left: '20%', side: 'left', size: 26, delay: 0.5, duration: 5.5 },
  { Icon: Hash, top: '50%', left: '22%', side: 'left', size: 30, delay: 2.5, duration: 7.5 },
  { Icon: Triangle, top: '75%', left: '10%', side: 'left', size: 28, delay: 1.2, duration: 8.2 },
  { Icon: Circle, top: '80%', left: '20%', side: 'left', size: 24, delay: 1.8, duration: 7 },

  { Icon: Minus, top: '15%', left: '92%', side: 'right', size: 30, delay: 0.5, duration: 6.2 },
  { Icon: X, top: '30%', left: '85%', side: 'right', size: 32, delay: 1.2, duration: 7.2 },
  { Icon: Ruler, top: '45%', left: '94%', side: 'right', size: 28, delay: 2.2, duration: 8.1 },
  { Icon: Orbit, top: '60%', left: '88%', side: 'right', size: 34, delay: 1.8, duration: 6.8 },
  { Icon: Square, top: '22%', left: '80%', side: 'right', size: 26, delay: 0.8, duration: 5.8 },
  { Icon: Book, top: '50%', left: '78%', side: 'right', size: 30, delay: 2.8, duration: 7.8 },
  { Icon: Pencil, top: '75%', left: '90%', side: 'right', size: 28, delay: 1.5, duration: 8.5 },
  { Icon: Plus, top: '80%', left: '80%', side: 'right', size: 24, delay: 2.0, duration: 7.2 },
]

// Pure counter with fade-in container
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(1)

  useEffect(() => {
    // Delay counting until fade-in animation starts
    const startTimeout = setTimeout(() => {
      let current = 1
      const steps = 40
      const duration = 2000 // 2 seconds counting duration
      const incrementTime = duration / steps

      const timer = setInterval(() => {
        current += Math.ceil(value / steps)
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(current)
        }
      }, incrementTime)

      return () => clearInterval(timer)
    }, 1900) // Matches motion.div delay

    return () => clearTimeout(startTimeout)
  }, [value])

  return (
    <motion.span
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.63, delay: 1.9, ease: 'easeOut' }}
    >
      {count}
      {suffix}
    </motion.span>
  )
}

export default function Hero() {
  const [hoveredCell, setHoveredCell] = useState<number | null>(null)
  const [hoveredBtn, setHoveredBtn] = useState<'promo' | 'daftar' | null>(null)
  
  const totalCells = 264
  const [promoActiveCells, setPromoActiveCells] = useState<Set<number>>(new Set())
  const [daftarActiveCells, setDaftarActiveCells] = useState<Set<number>>(new Set())

  const generateDistributedCells = useCallback(() => {
    const promo = new Set<number>()
    const daftar = new Set<number>()
    const chunkSize = Math.floor(totalCells / 12)

    for (let i = 0; i < 12; i++) {
      const start = i * chunkSize
      const end = Math.min(start + chunkSize, totalCells)
      promo.add(start + Math.floor(Math.random() * (end - start)))
    }

    for (let i = 0; i < 12; i++) {
      const start = i * chunkSize
      const end = Math.min(start + chunkSize, totalCells)
      let rand = start + Math.floor(Math.random() * (end - start))
      while (promo.has(rand) || daftar.has(rand)) {
        rand = start + Math.floor(Math.random() * (end - start))
      }
      daftar.add(rand)
    }

    return { promo, daftar }
  }, [totalCells])

  useEffect(() => {
    const { promo, daftar } = generateDistributedCells()
    setPromoActiveCells(promo)
    setDaftarActiveCells(daftar)
  }, [generateDistributedCells])

  useEffect(() => {
    if (!hoveredBtn) return

    const interval = setInterval(() => {
      const { promo, daftar } = generateDistributedCells()
      if (hoveredBtn === 'promo') {
        setPromoActiveCells(promo)
      } else if (hoveredBtn === 'daftar') {
        setDaftarActiveCells(daftar)
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [hoveredBtn, generateDistributedCells])

  return (
    <section id="beranda" className="relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden bg-bpc-cream pt-28 pb-16 sm:py-20">
      {/* Coordinate Grid Background */}
      <div className="absolute inset-0 z-0 grid grid-cols-12 md:grid-cols-24 auto-rows-fr gap-1 p-4 opacity-18 pointer-events-auto">
        {Array.from({ length: totalCells }).map((_, i) => {
          const isPromoActive = hoveredBtn === 'promo' && promoActiveCells.has(i)
          const isDaftarActive = hoveredBtn === 'daftar' && daftarActiveCells.has(i)
          const isActive = hoveredCell === i || isPromoActive || isDaftarActive

          return (
            <motion.div
              key={i}
              onMouseEnter={() => setHoveredCell(i)}
              onMouseLeave={() => setHoveredCell(null)}
              animate={{
                backgroundColor: isActive ? '#fb923c' : 'rgba(0,0,0,0)',
                borderColor: isActive ? '#f97316' : 'rgba(156, 163, 175, 0.4)',
                scale: isActive ? 1.03 : 1,
              }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className={`aspect-square w-full rounded-[6px] border ${
                isActive ? 'shadow-lg shadow-orange-400/40 z-10' : ''
              }`}
            />
          )
        })}
      </div>

      {/* Free-floating education icons (pointer-events-auto so they can be hovered/dragged/interacted, inside an interactive container) */}
      <div className="absolute inset-0 z-10 overflow-hidden hidden lg:block pointer-events-none">
        {floatingIcons.map((item, idx) => {
          const Icon = item.Icon
          const isLeft = item.side === 'left'
          const isSucked = (isLeft && hoveredBtn === 'promo') || (!isLeft && hoveredBtn === 'daftar')

          return (
            <motion.div
              key={idx}
              className="absolute text-orange-400 font-semibold pointer-events-auto cursor-grab active:cursor-grabbing"
              style={{ top: item.top, left: item.left }}
              drag
              dragConstraints={{ left: -150, right: 150, top: -150, bottom: 150 }}
              dragElastic={0.2}
              initial={{ opacity: 0, scale: 0.5, y: 40 }}
              animate={
                isSucked
                  ? {
                      x: isLeft ? '35vw' : '-35vw',
                      y: '12vh',
                      top: 'calc(50% - 24px)',
                      left: isLeft ? '0%' : '100%',
                      scale: 0.1,
                      opacity: 0.5,
                      rotate: isLeft ? 720 : -720,
                    }
                  : {
                      x: 0,
                      y: 0,
                      top: item.top,
                      left: item.left,
                      scale: 1,
                      opacity: 1,
                      rotate: 0,
                    }
              }
              transition={
                isSucked
                  ? { duration: 1.5, ease: 'easeInOut' }
                  : {
                      opacity: { duration: 0.98, delay: 1.9 + (item.delay * 0.07), ease: 'easeOut' },
                      scale: { duration: 0.98, delay: 1.9 + (item.delay * 0.07), ease: 'easeOut' },
                      y: { duration: 0.98, delay: 1.9 + (item.delay * 0.07), ease: 'easeOut' },
                      x: { duration: 1.5, ease: 'easeInOut' },
                      top: { duration: 1.5, ease: 'easeInOut' },
                      left: { duration: 1.5, ease: 'easeInOut' },
                      rotate: { duration: 1.5, ease: 'easeInOut' },
                    }
              }
            >
              <motion.div
                animate={{ y: [0, -20, 0], rotate: [0, 15, -15, 0] }}
                transition={{
                  duration: item.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: item.delay,
                }}
              >
                <Icon size={item.size} strokeWidth={1.8} />
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-[1100px] flex-col px-6 text-center gap-8">
        {/* 1. Word-by-word blur reveal for title (plays once on mount) */}
        <h1 className="text-4xl font-extrabold leading-[1.2] tracking-tight text-bpc-navy sm:text-5xl lg:text-7xl">
          <span className="block">
            {['Bimbingan', 'Belajar'].map((word, index) => (
              <motion.span
                key={word}
                className="inline-block mr-[0.25em]"
                initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.83, delay: 0.14 + index * 0.07, ease: 'easeOut' }}
              >
                {word}
              </motion.span>
            ))}
          </span>
          <span className="mt-2 block text-orange-400">
            {['Bina', 'Prestasi', 'Cemerlang'].map((word, index) => (
              <motion.span
                key={word}
                className="inline-block mr-[0.25em]"
                initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.83, delay: 0.34 + (index + 2) * 0.07, ease: 'easeOut' }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* 2. Fade in up for description */}
        <motion.p
          className="mx-auto max-w-[900px] text-lg leading-relaxed text-bpc-slate md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.63, delay: 1.0, ease: 'easeOut' }}
        >
          Setiap siswa memiliki potensi untuk{' '}
          <strong className="font-bold text-bpc-navy">berprestasi</strong>. Kami
          membantu <strong className="font-bold text-bpc-navy">membinanya</strong>{' '}
          melalui metode belajar yang terbaik. Siap membantu siswa-siswi yang{' '}
          <strong className="font-bold text-bpc-navy">cemerlang</strong>!
        </motion.p>

        {/* 3. Fade in up for CTA buttons */}
        <motion.div
          className="mx-auto flex max-w-[720px] w-full flex-col items-center justify-center gap-5 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.63, delay: 1.58, ease: 'easeOut' }}
        >
          <a
            href="/promo"
            onMouseEnter={() => setHoveredBtn('promo')}
            onMouseLeave={() => setHoveredBtn(null)}
            className="flex h-[56px] sm:h-[60px] w-full sm:w-auto flex-1 items-center justify-center gap-2.5 rounded-[12px] bg-orange-400 text-base sm:text-lg font-bold text-white shadow-lg shadow-orange-400/20 transition-all hover:bg-orange-500"
          >
            <Ticket className="h-5 w-5" />
            Cek Promo
          </a>
          <a
            href="#daftar"
            onMouseEnter={() => setHoveredBtn('daftar')}
            onMouseLeave={() => setHoveredBtn(null)}
            className="flex h-[56px] sm:h-[60px] w-full sm:w-auto flex-1 items-center justify-center rounded-[12px] border-2 border-orange-400 bg-white text-base sm:text-lg font-bold text-orange-400 transition-all hover:bg-orange-50"
          >
            Daftar Sekarang
          </a>
        </motion.div>

        {/* 4. Fade in + Active Counter incrementing */}
        <motion.div
          className="mx-auto grid w-full max-w-[700px] grid-cols-2 gap-5 sm:flex sm:items-center sm:justify-center sm:gap-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.63, delay: 1.9, ease: 'easeOut' }}
        >
          {stats.map((stat, idx) => (
            <div key={stat.label} className="flex flex-col items-center px-2 sm:flex-1">
              <div className="flex w-full items-center">
                <div className="flex-1 text-center">
                  <p className="text-lg font-black text-bpc-navy sm:text-2xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] font-medium whitespace-nowrap text-bpc-slate/60 uppercase tracking-wider">{stat.label}</p>
                </div>
                {idx < stats.length - 1 && (
                  <div className="hidden h-10 w-px bg-gray-200 sm:block" />
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
