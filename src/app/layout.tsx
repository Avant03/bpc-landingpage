import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bina Prestasi Cemerlang | Bimbingan Belajar Terbaik',
  description:
    'Bimbingan belajar Bina Prestasi Cemerlang (BPC) — membantu siswa SD, SMP, dan SMA meraih prestasi terbaik sejak 2015. 5 cabang di Jakarta Timur.',
  keywords: [
    'BPC',
    'Bina Prestasi Cemerlang',
    'bimbingan belajar',
    'les privat',
    'Jakarta Timur',
    'bimbel',
  ],
  openGraph: {
    title: 'Bina Prestasi Cemerlang',
    description:
      'Bimbingan belajar untuk siswa SD, SMP, dan SMA. Telah dipercaya sejak 2015.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-dvh flex flex-col">{children}</body>
    </html>
  )
}
