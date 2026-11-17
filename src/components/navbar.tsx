'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import ThemeToggle from '@/components/theme-toggle'

const navLinks = [
  { href: '/#beranda', label: 'Beranda' },
  { href: '/promo', label: 'Promo' },
  { href: '/#testimoni', label: 'Testimoni' },
  { href: '/tentang', label: 'Tentang Kami' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const isTentang = pathname === '/tentang'
  const isPromo = pathname === '/promo'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const headerClassName = cn(
    'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
    scrolled || isTentang || isPromo ? 'bg-white/90 backdrop-blur-md py-3 shadow-md shadow-black/5' : 'bg-transparent py-5'
  )

  const innerNav = (
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <Link href="/" className="flex items-center gap-3">
        <img src="/logo-bpc.png" alt="BPC" className="h-10 w-10 object-contain" />
        <div className="flex flex-col leading-tight">
          <span className="text-base font-bold text-bpc-navy">Bina Prestasi</span>
          <span className="text-xs font-bold tracking-wider text-bpc-orange uppercase">Cemerlang</span>
        </div>
      </Link>

      <div className="hidden items-center gap-10 md:flex">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="text-[15px] font-medium text-bpc-slate transition-colors hover:text-bpc-orange"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="#masuk"
          className="text-[15px] font-bold text-bpc-orange transition-colors hover:text-orange-600 mr-2"
        >
          Masuk
        </Link>
        <Link
          href="#daftar"
          className="text-[15px] font-bold text-bpc-orange transition-colors hover:text-orange-600"
        >
          Daftar
        </Link>
        <ThemeToggle />
      </div>

      <div className="flex items-center gap-2 md:hidden">
        <ThemeToggle />
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-bpc-navy"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute top-full left-0 right-0 border-t border-gray-100 bg-white px-6 py-6 md:hidden shadow-lg"
        >
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-bpc-slate"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-6 pt-2">
              <Link
                href="#masuk"
                onClick={() => setMobileOpen(false)}
                className="text-base font-bold text-bpc-orange"
              >
                Masuk
              </Link>
              <Link
                href="#daftar"
                onClick={() => setMobileOpen(false)}
                className="text-base font-bold text-bpc-orange"
              >
                Daftar
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  )

  if (isTentang || isPromo) {
    return <header className={headerClassName}>{innerNav}</header>
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        y: { duration: 0.63, delay: 1.2, ease: 'easeOut' },
        opacity: { duration: 1.13, delay: 2.2, ease: 'easeOut' }
      }}
      className={headerClassName}
    >
      {innerNav}
    </motion.header>
  )
}
