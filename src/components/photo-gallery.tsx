'use client'

import { motion } from 'framer-motion'

export default function PhotoGallery() {
  return (
    <section className="bg-bpc-cream py-24" id="kegiatan">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="section-rule" />
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-bpc-navy sm:text-5xl">
            Kegiatan Belajar di BPC
          </h2>
          <p className="mt-3 max-w-xl text-bpc-slate">
            Suasana belajar mengajar di BPC yang nyaman dan mendukung.
          </p>
        </motion.div>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
        >
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-xs">
            <div className="overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c7f1?w=1200&q=80"
                alt="Suasana belajar di BPC"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
