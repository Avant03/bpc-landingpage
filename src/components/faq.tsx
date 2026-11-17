'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Bagaimana cara mendaftar di BPC?',
    answer: 'Pendaftaran dapat dilakukan dengan mengunjungi cabang BPC terdekat atau melalui WhatsApp. Kakak tutor akan membantu proses pendaftaran dan konsultasi program yang sesuai.',
  },
  {
    question: 'Berapa biaya belajar di BPC?',
    answer: 'Biaya belajar tergantung program yang dipilih. Kami memiliki program reguler mulai dari Rp250.000 per bulan dan program privat mulai dari Rp100.000 per sesi. Hubungi kami untuk informasi biaya lebih lanjut.',
  },
  {
    question: 'Di mana pembelajaran siswa privat dilakukan?',
    answer: 'Kegiatan belajar privat one-on-one dilaksanakan di rumah siswa ataupun langsung di BPC. Kami memberikan kebebasan pilihan kepada orang tua dan siswa.',
  },
  {
    question: 'Apakah ada garansi peningkatan nilai?',
    answer: 'Kami berkomitmen memberikan pendampingan terbaik untuk setiap siswa. Dengan metode belajar yang tepat dan tutor berkualitas, sebagian besar siswa kami mengalami peningkatan nilai yang signifikan.',
  },
  {
    question: 'Apakah ada program Try Out?',
    answer: 'Ya, BPC secara rutin mengadakan Try Out (dengan nama ACC Test) untuk persiapan ujian semester, ujian sekolah, dan ujian lainnya. ACC Test dilengkapi dengan pembahasan dan analisis hasil belajar siswa.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="relative bg-bpc-cream py-20 sm:py-32 lg:py-48 px-6 overflow-hidden">
      <div className="mx-auto max-w-[900px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-10 sm:mb-20"
        >
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-bpc-navy">
            Pertanyaan <span className="text-orange-400">Umum</span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-4 sm:gap-6">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-[20px] sm:rounded-[24px] bg-white border border-stone-100 shadow-xl shadow-black/[0.03] overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex w-full items-center justify-between p-5 sm:p-7 text-left font-bold text-bpc-navy text-base sm:text-xl focus:outline-none"
                >
                  <span>{faq.question}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="text-stone-400 flex-shrink-0 ml-4"
                  >
                    <ChevronDown className="h-6 w-6" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-6 sm:px-7 sm:pb-8 text-bpc-slate text-sm sm:text-lg leading-relaxed border-t border-stone-100 pt-4 sm:pt-5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
