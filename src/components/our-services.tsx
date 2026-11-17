'use client'

import { motion, type Variants } from 'framer-motion'
import { BookOpen, Target, Users, Brain } from 'lucide-react'

const services = [
  {
    icon: BookOpen,
    title: 'Program Reguler',
    desc: 'Belajar sistematis sesuai kurikulum sekolah dengan tutor berpengalaman. Cocok untuk siswa yang ingin meningkatkan pemahaman materi.',
  },
  {
    icon: Target,
    title: 'Persiapan Ujian',
    desc: 'Program intensif menghadapi Ujian Sekolah, SNBT, dan ujian lainnya. Try out berkala dan pembahasan mendalam.',
  },
  {
    icon: Users,
    title: 'Les Privat',
    desc: 'Pendekatan one-on-one yang sepenuhnya disesuaikan dengan gaya belajar dan kebutuhan masing-masing siswa.',
  },
  {
    icon: Brain,
    title: 'Bimbingan Karakter',
    desc: 'Pembentukan karakter dan kebiasaan belajar positif melalui pendampingan personal dan motivasi berkelanjutan.',
  },
]

const staggerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function OurServices() {
  return (
    <section className="bg-bpc-cream py-24" id="layanan">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="section-rule" />
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-bpc-navy sm:text-5xl">
            Layanan Kami
          </h2>
          <p className="mt-3 max-w-xl text-bpc-slate">
            Program belajar yang dirancang untuk membantu siswa meraih prestasi terbaik.
          </p>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-all duration-200 hover:shadow-lg hover:shadow-bpc-orange/10"
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-bpc-orange/10">
                <s.icon className="h-6 w-6 text-bpc-orange" />
              </div>
              <h3 className="mt-5 font-bold text-bpc-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-bpc-slate">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
