'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { MapPin } from 'lucide-react'

const branches = [
  {
    name: 'Koja',
    badge: 'Cabang 1',
    address: 'Jalan Mangga Blok D Gg. V RT 010/10 No 8, RT.12/RW.10, Lagoa, Kec. Koja, Jkt Utara, Daerah Khusus Ibukota Jakarta 14270',
    image: '/images/cabang-koja.png',
    mapUrl: 'https://maps.app.goo.gl/Sn3EZzKxbfTVGPvb9',
  },
  {
    name: 'Cipinang',
    badge: 'Cabang 2',
    address: 'Jl. Aneka Elok No.5A, RT.13/RW.3, Cipinang Muara, Kecamatan Jatinegara, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13420',
    image: '/images/cabang-cipinang.png',
    mapUrl: 'https://maps.app.goo.gl/MF1R1UeLiC6fijhW9',
  },
  {
    name: 'Jatiwarna',
    badge: 'Cabang 3',
    address: 'Jl. Raya Hankam No.31, RT.003/RW.009, Jatiwarna, Kec. Pd. Melati, Kota Bks, Jawa Barat 17415',
    image: '/images/cabang-jatiwarna.png',
    mapUrl: 'https://maps.app.goo.gl/R4xGdAhpkARpEHFQA',
  },
  {
    name: 'Jaticempaka',
    badge: 'Cabang 4',
    address: 'Jl. Radar Selatan No.29, RT.008/RW.005, Jaticempaka, Kec. Pd. Gede, Kota Bks, Jawa Barat 17413',
    image: '/images/cabang-jaticempaka.png',
    mapUrl: 'https://maps.app.goo.gl/kQee2irxaFCgB4pV9',
  },
  {
    name: 'Sukapura',
    badge: 'Cabang 5',
    address: 'Komplek Walikota, Jl. Elang, RT.1/RW.6, Sukapura, Kec. Cilincing, Jkt Utara, Daerah Khusus Ibukota Jakarta 14140',
    image: '/images/cabang-sukapura.png',
    mapUrl: 'https://maps.app.goo.gl/Qpo5nNXsLivsAJGf6',
  },
]

export default function BranchesSection() {
  return (
    <section id="cabang" className="relative scroll-mt-24 bg-bpc-cream py-20 sm:py-32 lg:py-48 px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl px-2 lg:px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-10 sm:mb-20"
        >
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-bpc-navy">
            Pilih <span className="text-orange-400">Cabang</span> Terdekat
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {branches.map((branch, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col justify-between rounded-[24px] sm:rounded-[28px] bg-white p-5 sm:p-6 border border-stone-100 shadow-xl shadow-black/[0.03] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-400/15 hover:border-orange-400/30"
            >
              <div>
                <div className="relative h-[180px] sm:h-[220px] rounded-[16px] sm:rounded-[20px] overflow-hidden mb-5 sm:mb-6 bg-stone-100">
                  <Image
                    src={branch.image}
                    alt={branch.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-bpc-navy">{branch.name}</h3>
                  <span className="rounded-full bg-stone-100 px-3.5 py-1.5 text-xs font-medium text-stone-600 transition-colors duration-300 group-hover:bg-orange-50/80 group-hover:text-orange-500">
                    {branch.badge}
                  </span>
                </div>

                <div className="text-stone-600 text-sm leading-relaxed mb-8">
                  <span>{branch.address}</span>
                </div>
              </div>

              <div className="flex items-stretch gap-2">
                <a
                  href="#daftar"
                  className="flex-1 text-center rounded-[14px] bg-stone-100 py-3.5 text-sm font-bold text-bpc-navy transition-all duration-300 group-hover:bg-orange-400 group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-400/20 block"
                >
                  Daftar Sekarang
                </a>
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Lihat lokasi cabang ${branch.name}`}
                  className="flex h-auto aspect-square items-center justify-center rounded-[14px] bg-stone-100 text-bpc-navy transition-all duration-300 group-hover:bg-orange-400 group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-400/20"
                >
                  <MapPin className="h-5 w-5" strokeWidth={2} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
