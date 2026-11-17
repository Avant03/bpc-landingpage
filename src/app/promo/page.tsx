import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import * as motion from 'framer-motion/client'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Percent, Calendar, Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Promo BPC | Bina Prestasi Cemerlang',
  description: 'Dengan 5 cabang di Jakarta dan Bekasi, kami telah dipercaya oleh ratusan keluarga.',
}

const promos = [
  {
    icon: Percent,
    title: 'Diskon Pendaftaran',
    value: '30%',
    desc: 'Diskon khusus pendaftaran bulan ini untuk semua tingkat kelas.',
    badge: 'Hemat Rp 500.000',
  },
  {
    icon: Calendar,
    title: 'Trial Kelas 2 Hari',
    value: 'Free',
    desc: 'Coba kelas secara gratis selama 2 hari sebelum memutuskan bergabung.',
    badge: 'Tanpa Biaya',
  },
  {
    icon: Zap,
    title: 'Paket Early Bird',
    value: 'Cuma Rp 750rb',
    desc: 'Pembukaan kelas tahun ajaran baru dengan harga khusus terbatas.',
    badge: 'Hanya 50 Kuota',
  },
]

export default function PromoPage() {
  return (
    <div className="min-h-screen bg-bpc-cream flex flex-col justify-between">
      <Navbar />

      <main className="pt-24 sm:pt-28 pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-6 sm:mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-bpc-navy font-semibold hover:text-bpc-orange transition-colors text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali
          </Link>
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-bpc-navy">
              Promo <span className="text-orange-400">BPC</span>
            </h1>
            <p className="mt-4 text-bpc-slate text-lg max-w-2xl mx-auto">
              Dengan 5 cabang di Jakarta dan Bekasi, kami telah dipercaya oleh ratusan keluarga.
            </p>
          </motion.div>
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 mb-16 sm:mb-24">
          {promos.map((promo, i) => {
            const Icon = promo.icon
            return (
              <motion.div
                key={promo.title}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: 'easeOut' }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative rounded-[24px] sm:rounded-[32px] border border-gray-100 bg-white p-6 sm:p-8 shadow-sm hover:shadow-xl hover:border-orange-200 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-100 group-hover:bg-orange-50 transition-colors duration-300">
                    <Icon className="h-7 w-7 text-stone-500 group-hover:text-orange-500 transition-colors duration-300" />
                  </div>
                  <span className="rounded-full px-3 py-1 text-xs font-bold bg-stone-100 text-stone-600 group-hover:bg-orange-50 group-hover:text-orange-500 transition-colors duration-300">
                    {promo.badge}
                  </span>
                </div>

                <h3 className="text-xl font-black text-bpc-navy mb-2">{promo.title}</h3>
                <div className="text-3xl sm:text-4xl font-black text-orange-400 mb-3">{promo.value}</div>
                <p className="text-bpc-slate text-sm leading-relaxed mb-4">
                  {promo.desc}
                </p>

                <Link
                  href="/#daftar"
                  className="inline-flex items-center gap-2 text-sm font-bold text-bpc-orange group-hover:gap-3 transition-all"
                >
                  Klaim Promo
                  <ArrowLeft className="h-4 w-4 rotate-180" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </main>

      <Footer />
    </div>
  )
}
