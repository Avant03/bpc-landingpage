'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone } from 'lucide-react'

interface BranchCardProps {
  name: string
  address: string
  waNumber: string
  waText?: string
}

export default function BranchCard({
  name,
  address,
  waNumber,
  waText = 'Halo%20BPC%2C%20saya%20ingin%20daftar%20bimbel',
}: BranchCardProps) {
  return (
    <motion.div
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-all duration-200 hover:shadow-lg hover:shadow-bpc-orange/15"
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="mb-1 flex items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-bpc-orange">
          Cabang
        </span>
      </div>
      <h3 className="text-xl font-black text-bpc-navy">{name}</h3>

      <div className="mt-4 space-y-2">
        <div className="flex items-start gap-2 text-sm text-bpc-slate">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bpc-muted" />
          <span>{address}</span>
        </div>
      </div>

      <a
        href={`https://wa.me/${waNumber}?text=${waText}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-bpc-orange px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-bpc-orange-dark"
      >
        <Phone className="h-4 w-4" />
        Daftar via WhatsApp
      </a>
    </motion.div>
  )
}
