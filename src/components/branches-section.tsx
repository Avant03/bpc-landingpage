'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'

const branches = [
  { name: 'Koja', address: 'Jl. Raya Koja No. 45, Jakarta Utara' },
  { name: 'Cipinang', address: 'Jl. Cipinang Jaya No. 28, Jakarta Timur' },
  { name: 'Jatiwarna', address: 'Perumahan Jatiwarna Indah Blok C, Bekasi' },
  { name: 'Jatiwaringin', address: 'Jl. Jatiwaringin Raya No. 17, Bekasi' },
  { name: 'Sukapura', address: 'Jl. Sukapura Raya No. 32, Jakarta Utara' },
]

export default function BranchesSection() {
  return (
    <section className="bg-bpc-warm-gray py-24" id="daftar">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <span className="section-rule" />
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-bpc-navy sm:text-5xl">
              Cabang Kami
            </h2>
            <p className="mt-2 max-w-xl text-bpc-slate">
              Temukan cabang BPC terdekat di kotamu dan kunjungi langsung.
            </p>
          </div>
          <Link
            href="/cabang"
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 transition-colors hover:text-orange-500"
          >
            Lihat Semua Cabang <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          {branches.map((b) => (
            <Link
              key={b.name}
              href="/cabang"
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-orange-200"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                    Cabang BPC
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 text-orange-400 transition-transform group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-bpc-navy group-hover:text-orange-500 transition-colors">
                  {b.name}
                </h3>
                <div className="mt-4 flex items-start gap-2 text-sm text-bpc-slate">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bpc-muted" />
                  <span>{b.address}</span>
                </div>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
