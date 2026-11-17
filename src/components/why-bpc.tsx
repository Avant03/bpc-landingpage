'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const features = [
  {
    title: 'Tutor Berkualitas',
    image: '/images/1.png',
  },
  {
    title: 'Free Konsultasi',
    image: '/images/2.png',
  },
  {
    title: 'Intensif TKA',
    image: '/images/3.png',
  },
  {
    title: 'Ruangan AC dan Free Wifi',
    image: '/images/4.png',
  },
  {
    title: 'Menerima Pembayaran KJP',
    image: '/images/5.png',
  },
]

export default function WhyBpcSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="relative bg-bpc-cream py-20 sm:py-32 lg:py-48 px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl px-2 lg:px-4">
        {/* Section Header with Fade-in Up */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-bpc-navy">
            Kenapa Harus <span className="text-orange-400">BPC?</span>
          </h2>
        </motion.div>

        {/* Main Card Container with Fade-in Up */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-[24px] sm:rounded-[32px] bg-white p-4 sm:p-10 border border-stone-100 shadow-2xl shadow-black/[0.05]"
        >
          {/* Left Navigation Buttons */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {features.map((item, index) => {
              const isActive = activeIndex === index
              return (
                <motion.button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`flex items-center justify-between p-3.5 sm:p-5 rounded-[16px] sm:rounded-[20px] text-left transition-all duration-300 font-bold ${
                    isActive
                      ? 'bg-orange-400 text-white shadow-xl shadow-orange-400/25 scale-[1.02]'
                      : 'bg-stone-50/80 text-bpc-navy hover:bg-stone-100'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold ${
                      isActive ? 'bg-white text-orange-500' : 'bg-stone-200/80 text-stone-700'
                    }`}>
                      0{index + 1}
                    </span>
                    <span className="text-base sm:text-lg">{item.title}</span>
                  </div>
                  <span className={`text-sm transition-transform ${isActive ? 'translate-x-1' : 'opacity-40'}`}>
                    →
                  </span>
                </motion.button>
              )
            })}
          </div>

          {/* Right Image Display with AnimatePresence */}
          <div className="lg:col-span-7 relative h-[240px] sm:h-[400px] rounded-[18px] sm:rounded-[24px] overflow-hidden bg-stone-100 shadow-inner">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.05, filter: 'blur(4px)' }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="absolute inset-0 w-full h-full"
              >
                <Image
                  src={features[activeIndex].image}
                  alt={features[activeIndex].title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-8">
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="text-white"
                  >
                    <span className="text-xs uppercase tracking-wider bg-orange-400 px-3 py-1 rounded-full font-bold shadow-md">
                      KEUNGGULAN 0{activeIndex + 1}
                    </span>
                    <h4 className="text-2xl font-extrabold mt-3">{features[activeIndex].title}</h4>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
