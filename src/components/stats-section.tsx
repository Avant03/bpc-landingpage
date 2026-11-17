'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BookOpen, Users, MapPin, Award } from 'lucide-react'
import { useCountUp } from '@/lib/use-count-up'

const stats = [
  { icon: Users, value: '500+', label: 'Siswa Aktif' },
  { icon: BookOpen, value: '50+', label: 'Tutor Profesional' },
  { icon: MapPin, value: '5', label: 'Cabang di Jakarta Timur' },
  { icon: Award, value: '10+', label: 'Tahun Pengalaman' },
]

function parseStat(raw: string) {
  const match = raw.match(/^(\d+)(.*)$/)
  if (!match) return { num: 0, suffix: raw }
  return { num: parseInt(match[1], 10), suffix: match[2] }
}

function StatItem({ stat: { icon: Icon, value, label } }: { stat: typeof stats[number] }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { num, suffix } = parseStat(value)
  const count = useCountUp(num, 1.2, inView)

  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-bpc-orange/10">
        <Icon className="h-5 w-5 text-bpc-orange" />
      </div>
      <p className="text-3xl font-black tracking-tight text-bpc-navy">
        {count}{suffix}
      </p>
      <p className="mt-1 text-sm text-bpc-slate">{label}</p>
    </motion.div>
  )
}

export default function StatsSection() {
  return (
    <section className="bg-bpc-cream py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  )
}
