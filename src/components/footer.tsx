import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './reveal'

const branches = [
  'Koja', 'Cipinang', 'Jatiwarna', 'Jaticempaka', 'Sukapura',
]
const navLinks = [
  { href: '/#beranda', label: 'Beranda' },
  { href: '/promo', label: 'Promo' },
  { href: '/#testimoni', label: 'Testimoni' },
  { href: '/tentang', label: 'Tentang Kami' },
]

export default function Footer() {
  return (
    <footer className="bg-bpc-navy pt-12 sm:pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-4">
            <div className="col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2.5">
                <img src="/logo-bpc.png" alt="BPC" className="h-10 w-10 object-contain" />
                <div className="flex flex-col leading-tight">
                  <span className="text-base font-bold text-white">Bina Prestasi</span>
                  <span className="text-xs font-bold tracking-wider text-bpc-orange uppercase">Cemerlang</span>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-400">
                Bimbingan belajar yang membantu siswa SD, SMP, dan SMA meraih
                prestasi terbaik sejak 2010.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                Cabang
              </h4>
              <ul className="mt-4 space-y-2">
                {branches.map((b) => (
                  <li key={b}>
                    <Link
                      href="/cabang"
                      className="text-sm text-gray-400 transition-colors hover:text-white"
                    >
                      {b}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                Navigasi
              </h4>
              <ul className="mt-4 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-1">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                Portal
              </h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href="https://app.binaprestasicemerlang.com/login"
                    className="flex items-center gap-1 text-sm text-bpc-orange transition-colors hover:text-orange-400"
                  >
                    Masuk BPC App
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <hr className="my-10 border-gray-800" />
        <p className="text-center text-xs text-gray-600">
          &copy; {new Date().getFullYear()} Bina Prestasi Cemerlang. All rights
          reserved.
        </p>
      </div>
    </footer>
  )
}
