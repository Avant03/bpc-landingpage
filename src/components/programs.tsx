'use client'

import { motion } from 'framer-motion'
import { BookOpen, Users, Target, Award } from 'lucide-react'

const programs = [
  {
    title: 'Program Reguler',
    description: 'Belajar sesuai kurikulum sekolah bersama tutor berpengalaman.',
    badge: 'Mulai dari Rp250.000 per bulan',
    icon: BookOpen,
    image: '/images/1.png',
  },
  {
    title: 'Program Privat',
    description: 'Pembelajaran one-on-one sesuai kebutuhan siswa.',
    badge: 'Mulai dari Rp100.000 per sesi',
    icon: Users,
    image: '/images/2.png',
  },
  {
    title: 'Persiapan Ujian',
    description: 'Program intensif dengan try out dan pembahasan ujian.',
    badge: 'Termasuk program reguler/privat',
    icon: Target,
    image: '/images/3.png',
  },
  {
    title: 'Bimbingan Karakter',
    description: 'Pendampingan untuk membangun karakter dan kebiasaan belajar positif.',
    badge: 'Termasuk program reguler/privat',
    icon: Award,
    image: '/images/4.png',
  },
]

export default function ProgramsSection() {
  return (
    <section className="relative bg-bpc-cream py-20 sm:py-32 lg:py-48 px-6 overflow-hidden">
      <div className="mx-auto max-w-[900px]">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-bpc-navy">
            Program <span className="text-orange-400">Kami</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          {programs.map((prog, index) => {
            const IconComponent = prog.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col overflow-hidden rounded-[24px] sm:rounded-[28px] bg-white p-4 sm:p-5 border border-stone-100 shadow-xl shadow-black/[0.03] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-400/15 hover:border-orange-400/30"
              >
                <div className="w-full h-44 sm:h-56 relative overflow-hidden rounded-[16px] sm:rounded-[20px] bg-stone-100 mb-5 sm:mb-6">
                  <img 
                    src={prog.image} 
                    alt={prog.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col justify-between flex-grow px-2 pb-2 text-left">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-bpc-navy">{prog.title}</h3>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-50 text-stone-600 transition-colors duration-300 group-hover:bg-orange-50 group-hover:text-orange-500 shrink-0">
                        <IconComponent className="h-5 w-5" strokeWidth={1.8} />
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-bpc-slate mb-4">
                      {prog.description}
                    </p>

                    <div className="mb-6">
                      <span className="inline-block rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600 transition-colors duration-300 group-hover:bg-orange-50 group-hover:text-orange-500">
                        {prog.badge}
                      </span>
                    </div>
                  </div>

                  <button
                    className="w-full rounded-[14px] bg-stone-100 py-3 text-sm font-bold text-bpc-navy transition-all duration-300 group-hover:bg-orange-400 group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-400/20"
                  >
                    Lebih Detail
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
