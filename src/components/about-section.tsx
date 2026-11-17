'use client'

import { motion, type Variants } from 'framer-motion'
import { Target, Eye, GraduationCap } from 'lucide-react'

const values = [
  {
    icon: GraduationCap,
    title: 'Pendidikan Berkualitas',
    desc: 'Kurikulum terstruktur dengan tutor berpengalaman di bidangnya.',
  },
  {
    icon: Target,
    title: 'Fokus pada Hasil',
    desc: 'Pendekatan personal yang disesuaikan dengan kebutuhan setiap siswa.',
  },
  {
    icon: Eye,
    title: 'Visi Masa Depan',
    desc: 'Membangun fondasi akademik kuat untuk masa depan yang lebih cerah.',
  },
]

const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function AboutSection() {
  return (
    <section className="bg-bpc-warm-gray py-24" id="tentang">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="section-rule" />
        </motion.div>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="flex items-start gap-5">
              <img
                src="/logo-bpc.png"
                alt="Bina Prestasi Cemerlang"
                className="mt-1 h-14 w-14 shrink-0"
                loading="lazy"
              />
              <div>
                <h2 className="text-4xl font-bold leading-tight tracking-tight text-bpc-navy sm:text-5xl">
                  Lebih dari sekadar bimbingan belajar
                </h2>
              </div>
            </div>
            <p className="mt-6 leading-relaxed text-bpc-slate">
              Bina Prestasi Cemerlang hadir sejak 2015 dengan misi membantu
              siswa Indonesia meraih prestasi akademik terbaik. Kami percaya
              setiap siswa memiliki potensi — tugas kami adalah menemukan dan
              mengembangkannya melalui pendekatan belajar yang personal,
              tutor berkualitas, dan lingkungan yang mendukung.
            </p>
            <p className="mt-4 leading-relaxed text-bpc-slate">
              Dengan 5 cabang di Jakarta Timur, kami telah membantu ribuan
              siswa dari tingkat SD, SMP, hingga SMA mencapai target akademik
              mereka — baik melalui program reguler, persiapan ujian, maupun
              les privat.
            </p>
          </motion.div>

          <motion.div
            className="space-y-8"
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {values.map((v) => (
              <motion.div key={v.title} className="flex gap-4" variants={itemVariants}>
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bpc-orange/10">
                  <v.icon className="h-5 w-5 text-bpc-orange" />
                </div>
                <div>
                  <h3 className="font-bold text-bpc-navy">{v.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-bpc-slate">
                    {v.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
