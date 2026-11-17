'use client'

import { motion } from 'framer-motion'

export default function CTASection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="relative overflow-hidden rounded-[2rem] bg-orange-400 px-8 py-20 text-center text-white"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Ambient blob decorations */}
          <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <h2 className="relative z-10 text-4xl font-bold tracking-tight sm:text-5xl">
            Ayo Belajar di BPC!
          </h2>
          <p className="relative z-10 mx-auto mt-6 max-w-2xl text-lg text-white/90">
            Dapatkan pengalaman belajar yang asyik dan raih prestasi impianmu bersama kami. 
            Konsultasi gratis untuk pendaftar baru.
          </p>

          <div className="relative z-10 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/6281287373318?text=Halo%20BPC%2C%20saya%20ingin%20daftar%20bimbel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-xl bg-white px-10 text-base font-bold text-orange-400 shadow-xl transition-all hover:bg-orange-50"
            >
              Daftar Sekarang
            </a>
            <a
              href="https://wa.me/6281287373318?text=Halo%20BPC%2C%20saya%20ingin%20tanya%20program%20belajar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-xl border-2 border-white/40 px-10 text-base font-bold text-white transition-all hover:bg-white/10"
            >
              Tanya Admin
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
