'use client'

import { motion, type Variants } from 'framer-motion'

const testimonials = [
  {
    quote: 'Bergabung dengan BPC adalah keputusan terbaik. Nilai saya naik drastis dan saya jadi lebih percaya diri di kelas.',
    name: 'Siti Nurhaliza',
    role: 'Siswi Kelas 12 SMA',
    initial: 'SN',
  },
  {
    quote: 'Tutor di BPC sabar banget ngajarin saya matematika. Sekarang saya jadi suka hitung-hitungan!',
    name: 'Rafi Ahmad',
    role: 'Siswa Kelas 8 SMP',
    initial: 'RA',
  },
  {
    quote: 'Try out di BPC sangat membantu saya menghadapi ujian. Pembahasannya detail dan mudah dipahami.',
    name: 'Dinda Permata',
    role: 'Siswi Kelas 9 SMP',
    initial: 'DP',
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

export default function Pengalaman() {
  return (
    <section className="bg-bpc-warm-gray py-24" id="pengalaman">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="section-rule" />
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-bpc-navy sm:text-5xl">
            Pengalaman Mereka Bersama BPC
          </h2>
          <p className="mt-3 max-w-xl text-bpc-slate">
            Cerita dan kesan dari siswa-siswi yang telah belajar di BPC.
          </p>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-6 md:grid-cols-3"
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs"
              variants={cardVariants}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bpc-orange/10 text-sm font-bold text-bpc-orange">
                {t.initial}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-bpc-slate">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 border-t border-gray-100 pt-4">
                <p className="text-sm font-bold text-bpc-navy">{t.name}</p>
                <p className="text-xs text-bpc-muted">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
