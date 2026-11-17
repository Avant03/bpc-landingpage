'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, X, Book, Pencil, FlaskConical, Ruler, Orbit } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'

const ctaFloatingIcons = [
  { Icon: Plus, top: '20%', left: '8%', side: 'left', size: 30, delay: 0, duration: 6 },
  { Icon: Book, top: '38%', left: '15%', side: 'left', size: 34, delay: 1, duration: 7 },
  { Icon: Pencil, top: '56%', left: '8%', side: 'left', size: 28, delay: 2, duration: 8 },
  { Icon: FlaskConical, top: '74%', left: '12%', side: 'left', size: 32, delay: 1.5, duration: 6.5 },

  { Icon: Minus, top: '20%', left: '92%', side: 'right', size: 30, delay: 0.5, duration: 6.2 },
  { Icon: X, top: '38%', left: '85%', side: 'right', size: 32, delay: 1.2, duration: 7.2 },
  { Icon: Ruler, top: '56%', left: '94%', side: 'right', size: 28, delay: 2.2, duration: 8.1 },
  { Icon: Orbit, top: '74%', left: '88%', side: 'right', size: 34, delay: 1.8, duration: 6.8 },
]

const headlines = [
  {
    words: [
      { text: 'Saatnya', colored: false },
      { text: 'Naik', colored: true },
      { text: 'Level', colored: true },
      { text: 'dalam', colored: false },
      { text: 'Belajar!', colored: false },
    ],
  },
  {
    words: [
      { text: 'Saatnya', colored: false },
      { text: 'Kamu', colored: false },
      { text: 'Belajar', colored: true },
      { text: 'Bareng', colored: true },
      { text: 'BPC!', colored: true },
    ],
  },
]

export default function CtaSection() {
  const [hoveredCell, setHoveredCell] = useState<number | null>(null)
  const [hoveredBtn, setHoveredBtn] = useState<'promo' | 'daftar' | null>(null)
  const [currentHeadline, setCurrentHeadline] = useState(0)
  
  const totalCells = 168
  const [promoActiveCells, setPromoActiveCells] = useState<Set<number>>(new Set())
  const [daftarActiveCells, setDaftarActiveCells] = useState<Set<number>>(new Set())

  // Rotating headline timer (every 3.8s to allow word stagger)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeadline((prev) => (prev + 1) % headlines.length)
    }, 3800)
    return () => clearInterval(timer)
  }, [])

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

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
    exit: {
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  }

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 25,
      filter: 'blur(8px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.45,
        ease: "easeOut" as const,
      },
    },
    exit: {
      opacity: 0,
      y: -25,
      filter: 'blur(8px)',
      transition: {
        duration: 0.35,
        ease: "easeIn" as const,
      },
    },
  }

  return (
    <section id="daftar" className="relative scroll-mt-24 bg-bpc-cream py-20 sm:py-32 lg:py-48 px-6 overflow-hidden text-center">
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

      {/* Free-floating education icons */}
      <div className="absolute inset-0 z-10 overflow-hidden hidden lg:block pointer-events-none">
        {ctaFloatingIcons.map((item, idx) => {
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
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                isSucked
                  ? {
                      top: 'calc(72% - 40px)',
                      left: isLeft ? '35%' : '65%',
                      scale: 0.1,
                      opacity: 0.5,
                      rotate: isLeft ? 720 : -720,
                    }
                  : {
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
                      opacity: { duration: 1.2, delay: 0.5 + (item.delay * 0.1), ease: 'easeOut' },
                      scale: { duration: 1.2, delay: 0.5 + (item.delay * 0.1), ease: 'easeOut' },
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

      <div className="relative z-20 mx-auto max-w-[1000px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <p className="text-lg sm:text-xl font-medium text-bpc-slate mb-4">
            Siap bergabung?
          </p>

          <div className="min-h-[100px] sm:min-h-[110px] flex items-center justify-center mb-8 sm:mb-12 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.h2
                key={currentHeadline}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-4xl sm:text-5xl font-bold tracking-tight text-bpc-navy"
              >
                {headlines[currentHeadline].words.map((word, i) => (
                  <motion.span
                    key={i}
                    variants={wordVariants}
                    className={`inline-block ${word.colored ? 'text-orange-400' : 'text-bpc-navy'}`}
                  >
                    {word.text}
                  </motion.span>
                ))}
              </motion.h2>
            </AnimatePresence>
          </div>

          <div className="mx-auto flex max-w-[720px] w-full flex-col items-center justify-center gap-3 sm:gap-5 sm:flex-row">
            <a
              href="#daftar"
              onMouseEnter={() => setHoveredBtn('promo')}
              onMouseLeave={() => setHoveredBtn(null)}
              className="flex h-[60px] flex-1 items-center justify-center rounded-[12px] bg-orange-400 text-lg font-bold text-white shadow-lg shadow-orange-400/20 transition-all hover:bg-orange-500 w-full"
            >
              Daftar Sekarang
            </a>
            <a
              href="#masuk"
              onMouseEnter={() => setHoveredBtn('daftar')}
              onMouseLeave={() => setHoveredBtn(null)}
              className="flex h-[60px] flex-1 items-center justify-center rounded-[12px] border-2 border-orange-400 bg-white text-lg font-bold text-orange-400 transition-all hover:bg-orange-50 w-full"
            >
              Masuk ke App
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
