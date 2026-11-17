import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import * as motion from 'framer-motion/client'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Tentang Kami BPC | Bina Prestasi Cemerlang',
  description: 'Lebih dari sekadar Bimbingan belajar — Bina Prestasi Cemerlang',
}

export default function TentangPage() {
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

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left Column: Badge */}
            <div className="lg:col-span-5 relative flex flex-col items-center">
              <div className="relative w-full max-w-[240px] sm:max-w-[320px] aspect-square flex items-center justify-center z-10">
                <Image
                  src="/logo-bpc.png"
                  alt="Logo BPC"
                  fill
                  className="object-contain drop-shadow-lg"
                  priority
                />
              </div>
            </div>

            {/* Right Column: Text */}
            <div className="lg:col-span-7">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight text-bpc-navy">
                Lebih dari sekadar <br />
                <span className="text-orange-400">Bimbingan belajar</span>
              </h1>
              <div className="mt-6 space-y-4 text-bpc-slate text-base sm:text-lg leading-relaxed font-normal">
                <p>
                  Setiap perjalanan menuju prestasi dimulai dari kesempatan untuk belajar dengan cara yang tepat. Sejak 2010, <strong className="text-bpc-navy font-semibold">Bina Prestasi Cemerlang</strong> hadir untuk membantu siswa menemukan potensi terbaik mereka melalui pendampingan yang personal, tutor yang berdedikasi, dan suasana belajar yang menyenangkan.
                </p>
                <p>
                  Dengan 5 cabang di Jakarta dan Bekasi, kami telah dipercaya oleh <strong className="text-bpc-navy font-semibold">ratusan keluarga</strong> untuk mendampingi siswa SD, SMP, dan SMA dalam meraih hasil belajar yang lebih baik.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
