import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { supabase } from '@/lib/supabase'
import type { News } from '@/lib/supabase'
import { ArrowLeft, Calendar, User } from 'lucide-react'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const { data } = await supabase
    .from('news')
    .select('slug')
    .eq('is_published', true)

  return (data || []).map((item: { slug: string }) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const { data } = await supabase
    .from('news')
    .select('title, excerpt')
    .eq('slug', slug)
    .single()

  return {
    title: data ? `${data.title} | BPC` : 'Berita | BPC',
    description: data?.excerpt || 'Berita Bina Prestasi Cemerlang',
  }
}

export default async function BeritaDetailPage({ params }: Props) {
  const { slug } = await params
  const { data } = await supabase
    .from('news')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .single()

  const news = data as News | null
  if (!news) notFound()

  const formattedDate = new Date(news.created_at).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-bpc-cream pt-36 pb-24">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <a
              href="/berita"
              className="mb-6 inline-flex items-center gap-1.5 text-sm text-bpc-slate transition-colors hover:text-bpc-navy"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Berita
            </a>
            <span className="section-rule" />
            <h1 className="text-3xl font-black leading-tight tracking-tight text-bpc-navy lg:text-4xl">
              {news.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-bpc-muted">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {formattedDate}
              </span>
              {news.author && (
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  {news.author}
                </span>
              )}
            </div>
          </div>
        </section>

        {news.cover_image && (
          <div className="aspect-[2/1] overflow-hidden bg-gray-100">
            <img
              src={news.cover_image}
              alt={news.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <article className="bg-white py-16">
          <div className="prose-custom mx-auto max-w-3xl px-6 lg:px-8">
            <div
              className="text-base leading-relaxed text-bpc-slate"
              dangerouslySetInnerHTML={{ __html: news.content }}
            />
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
