'use client'

import { motion, type Variants } from 'framer-motion'
import { GraduationCap, Medal, Clock, HeartHandshake, TrendingUp } from 'lucide-react'

const reasons = [
  {
    icon: GraduationCap,
    title: 'Tutor Berkualitas',
    desc: 'Tenaga pengajar berpengalaman dan berdedikasi tinggi dalam mendampingi siswa.',
  },
  {
    icon: Medal,
    title: 'Kurikulum Terstruktur',
    desc: 'Materi belajar yang dirancang khusus sesuai tingkat pendidikan dan kebutuhan siswa.',
  },
  {
    icon: Clock,
    title: 'Jam Belajar Fleksibel',
    desc: 'Jadwal yang dapat disesuaikan dengan kegiatan sekolah dan kegiatan lainnya.',
  },
  {
    icon: HeartHandshake,
    title: 'Pendekatan Personal',
    desc: 'Setiap siswa mendapatkan perhatian penuh untuk mengoptimalkan potensi mereka.',
  },
  {
    icon: TrendingUp,
    title: 'Hasil Terbukti',
    desc: 'Ribuan siswa telah merasakan peningkatan prestasi akademik yang signifikan.',
  },
]

const staggerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function WhyChooseBPC() {
  return (
    <section className="bg-bpc-warm-gray py-24" id="mengapa-bpc">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="section-rule" />
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-bpc-navy sm:text-5xl">
            Mengapa Harus Memilih BPC?
          </h2>
          <p className="mt-3 max-w-xl text-bpc-slate">
            Kami berkomitmen memberikan pengalaman belajar terbaik untuk setiap siswa.
          </p>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {reasons.map((r) => (
            <motion.div
              key={r.title}
              className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-all duration-200 hover:shadow-md"
              variants={itemVariants}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bpc-orange/10">
                <r.icon className="h-6 w-6 text-bpc-orange" />
              </div>
              <div>
                <h3 className="font-bold text-bpc-navy">{r.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-bpc-slate">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
