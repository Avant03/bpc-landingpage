import NewsCard from './news-card'
import Reveal from './reveal'
import { supabase } from '@/lib/supabase'
import type { News } from '@/lib/supabase'

export default async function NewsSection() {
  const { data } = await supabase
    .from('news')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .limit(3)

  const newsItems = (data || []) as News[]

  if (newsItems.length === 0) return null

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="flex items-end justify-between">
            <div>
              <span className="section-rule" />
              <h2 className="text-4xl font-bold leading-tight tracking-tight text-bpc-navy sm:text-5xl">
                Berita & Artikel Pendidikan
              </h2>
              <p className="mt-2 text-bpc-slate">
                Informasi dan wawasan seputar dunia pendidikan.
              </p>
            </div>
            <a
              href="/berita"
              className="hidden shrink-0 text-sm font-semibold text-bpc-orange transition-colors hover:text-orange-600 sm:inline"
            >
              Lihat Semua &rarr;
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((item) => (
            <NewsCard key={item.id} news={item} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <a
            href="/berita"
            className="text-sm font-semibold text-bpc-orange transition-colors hover:text-orange-600"
          >
            Lihat Semua &rarr;
          </a>
        </div>
      </div>
    </section>
  )
}
