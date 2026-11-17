import type { News } from '@/lib/supabase'

interface NewsCardProps {
  news: News
}

export default function NewsCard({ news }: NewsCardProps) {
  return (
    <a
      href={`/berita/${news.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs transition-all hover:shadow-md"
    >
      {news.cover_image ? (
        <div className="aspect-[16/9] overflow-hidden bg-gray-100">
          <img
            src={news.cover_image}
            alt={news.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/9] items-center justify-center bg-orange-50">
          <span className="text-4xl font-black text-bpc-orange/30">BPC</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <time className="text-xs text-bpc-muted">
          {new Date(news.created_at).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </time>
        <h3 className="mt-2 font-semibold leading-snug text-bpc-navy transition-colors group-hover:text-bpc-orange">
          {news.title}
        </h3>
        {news.excerpt && (
          <p className="mt-1.5 text-sm leading-relaxed text-bpc-slate line-clamp-2">
            {news.excerpt}
          </p>
        )}
      </div>
    </a>
  )
}
