import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import NewsCard from '@/components/news-card'
import { supabase } from '@/lib/supabase'
import type { News } from '@/lib/supabase'

export const metadata: Metadata = {
  title: 'Berita & Artikel | Bina Prestasi Cemerlang',
  description:
    'Berita dan artikel pendidikan terbaru dari Bina Prestasi Cemerlang.',
}

export default async function BeritaPage() {
  const { data } = await supabase
    .from('news')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  const newsItems = (data || []) as News[]

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-bpc-cream pt-36 pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <span className="section-rule" />
            <h1 className="text-4xl font-black leading-tight tracking-tight text-bpc-navy lg:text-5xl">
              Berita & Artikel Pendidikan
            </h1>
            <p className="mt-4 max-w-xl text-lg text-bpc-slate">
              Informasi, wawasan, dan tips seputar dunia pendidikan untuk
              siswa dan orang tua.
            </p>
          </div>
        </section>

        <section className="bg-bpc-warm-gray py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            {newsItems.length === 0 ? (
              <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
                <p className="text-bpc-muted">
                  Belum ada berita. Kunjungi halaman ini lagi nanti.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {newsItems.map((item) => (
                  <NewsCard key={item.id} news={item} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
