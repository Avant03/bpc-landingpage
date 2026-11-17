'use client'

import { motion } from 'framer-motion'
import { Sparkles, Users, BookOpen, MessageSquare, Calendar, User, Trophy } from 'lucide-react'

const pipelineSteps = [
  {
    step: '01',
    title: 'Analisis Kebutuhan Siswa',
    icon: Sparkles,
    previewType: 'analysis',
  },
  {
    step: '02',
    title: 'Pencocokan Tutor Terbaik',
    icon: Users,
    previewType: 'matching',
  },
  {
    step: '03',
    title: 'Sesi Belajar & Latihan Intensif',
    icon: BookOpen,
    previewType: 'learning',
  },
  {
    step: '04',
    title: 'Evaluasi & Konsultasi Berkelanjutan',
    icon: MessageSquare,
    previewType: 'evaluation',
  },
  {
    step: '05',
    title: 'Meraih Prestasi Puncak',
    icon: Calendar,
    previewType: 'success',
  },
]

export default function PipelineSection() {
  return (
    <section className="relative bg-bpc-cream py-20 sm:py-32 lg:py-48 px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl px-2 lg:px-4">
        <div className="text-center mb-10 sm:mb-20">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-bpc-navy">
            Benefit <span className="text-orange-400">Belajar</span> di BPC
          </h2>
        </div>

        <div className="space-y-12 sm:space-y-20 lg:space-y-24">
          {pipelineSteps.map((item, index) => {
            const IconComponent = item.icon

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12"
              >
                {/* Text Content */}
                <div className="w-full lg:w-1/2 flex items-start gap-4 pt-2">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-500 shadow-sm border border-orange-100">
                    <IconComponent className="h-6 w-6" strokeWidth={2} />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-normal text-bpc-navy leading-tight pt-2">
                    {item.title}
                  </h3>
                </div>

                {/* Visual Preview Box */}
                <div className="w-full lg:w-1/2">
                  <div className="rounded-[24px] bg-white p-6 sm:p-8 border border-stone-100 shadow-xl shadow-black/[0.04] relative overflow-hidden group hover:border-orange-400/30 hover:-translate-y-1.5 transition-all duration-300">
                    <div className="absolute top-0 right-0 h-32 w-32 bg-orange-400/5 rounded-bl-full pointer-events-none transition-transform duration-500 group-hover:scale-110" />

                    {item.previewType === 'analysis' && (
                      <div className="space-y-3 font-mono text-xs sm:text-sm text-bpc-navy">
                        <div className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-100">
                          <span className="font-bold">Target Akademik:</span>
                          <span className="text-orange-500 font-bold">Masuk Sekolah Favorit</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-100">
                          <span className="font-bold">Gaya Belajar:</span>
                          <span className="text-stone-600">Visual & Interaktif</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-orange-50/60 border border-orange-200/50">
                          <span className="font-bold text-orange-600">Progres Akademik:</span>
                          <span className="text-orange-600 font-bold">Rutin Latihan Soal</span>
                        </div>
                      </div>
                    )}

                    {item.previewType === 'matching' && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-stone-50 border border-stone-100">
                          <div className="h-10 w-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                            <User className="h-5 w-5" strokeWidth={2} />
                          </div>
                          <div>
                            <div className="font-bold text-bpc-navy text-sm">Tutor Profesional</div>
                            <div className="text-xs text-stone-500">Pengalaman 5+ Tahun · Lulusan Kampus Favorit</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-orange-50/60 border border-orange-200/50 text-xs font-semibold text-orange-600">
                          <span>Kecocokan siswa dengan tutor:</span>
                          <span className="font-bold">Sangat Cocok</span>
                        </div>
                      </div>
                    )}

                    {item.previewType === 'learning' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-100 text-xs sm:text-sm">
                          <span className="font-bold text-bpc-navy">Penjelasan Materi:</span>
                          <span className="text-orange-500 font-bold">Pemecahan Bentuk Aljabar</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                          <div className="p-3 rounded-xl bg-stone-50 border border-stone-100 text-center">
                            <span className="text-stone-400 block mb-1">Try Out</span>
                            <span className="text-bpc-navy">Skor 92.5</span>
                          </div>
                          <div className="p-3 rounded-xl bg-stone-50 border border-stone-100 text-center">
                            <span className="text-stone-400 block mb-1">Pemahaman</span>
                            <span className="text-orange-500">Tuntas</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {item.previewType === 'evaluation' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-100 text-xs sm:text-sm">
                          <span className="font-bold text-bpc-navy">Catatan harian siswa:</span>
                          <span className="text-orange-500 font-bold">Tercatat Setiap Jadwal Les</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-orange-50/60 border border-orange-200/50 text-xs font-semibold text-orange-600">
                          <span>Konsultasi di Luar Hari Les</span>
                          <span className="font-bold">Gratis</span>
                        </div>
                      </div>
                    )}

                    {item.previewType === 'success' && (
                      <div className="space-y-3 text-center py-2">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600 mb-2">
                          <Trophy className="h-6 w-6" strokeWidth={2} />
                        </div>
                        <div className="text-base font-extrabold text-bpc-navy">Lolos ke Sekolah Favorit</div>
                        <p className="text-xs text-stone-500 max-w-[280px] mx-auto">
                          Ribuan siswa telah membuktikannya. Kini giliranmu merayakan keberhasilan bersama BPC.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
