import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import BranchCard from '@/components/branch-card'

export const metadata: Metadata = {
  title: 'Cabang | Bina Prestasi Cemerlang',
  description:
    'Temukan cabang Bina Prestasi Cemerlang terdekat di Jakarta Timur. Koja, Cipinang, Jatiwarna, Jatiwaringin, dan Sukapura.',
}

const branches = [
  {
    name: 'Koja',
    address: 'Jl. Raya Koja No. 45, Jakarta Utara',
    waNumber: '6281287373318',
  },
  {
    name: 'Cipinang',
    address: 'Jl. Cipinang Jaya No. 28, Jakarta Timur',
    waNumber: '6281287373318',
  },
  {
    name: 'Jatiwarna',
    address: 'Perumahan Jatiwarna Indah Blok C, Bekasi',
    waNumber: '6281287373318',
  },
  {
    name: 'Jatiwaringin',
    address: 'Jl. Jatiwaringin Raya No. 17, Bekasi',
    waNumber: '6281287373318',
  },
  {
    name: 'Sukapura',
    address: 'Jl. Sukapura Raya No. 32, Jakarta Utara',
    waNumber: '6281287373318',
  },
]

export default function CabangPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-bpc-cream pt-36 pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <span className="section-rule" />
            <h1 className="text-4xl font-black leading-tight tracking-tight text-bpc-navy lg:text-5xl">
              Cabang Kami
            </h1>
            <p className="mt-4 max-w-xl text-lg text-bpc-slate">
              BPC hadir di 5 cabang di Jakarta Timur dan sekitarnya. Kunjungi
              cabang terdekat atau daftar via WhatsApp.
            </p>
          </div>
        </section>

        <section className="bg-bpc-warm-gray py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {branches.map((b) => (
                <BranchCard key={b.name} {...b} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
            <h2 className="text-2xl font-black text-bpc-navy lg:text-3xl">
              Tidak menemukan cabang terdekat?
            </h2>
            <p className="mt-4 text-bpc-slate">
              Hubungi kami melalui WhatsApp untuk konsultasi dan pendaftaran.
              Tim kami siap membantu Anda.
            </p>
            <a
              href="https://wa.me/6281287373318?text=Halo%20BPC%2C%20saya%20ingin%20daftar%20bimbel"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-xl bg-bpc-orange px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition-all hover:bg-orange-600"
            >
              Hubungi Via WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
