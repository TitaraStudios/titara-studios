import { Link } from 'react-router-dom'
import { Clock, ArrowRight } from 'lucide-react'
import type { NewsPost } from '@/types'
import { getCategoryLabel } from '@/data/news'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import LazyImage from '@/components/ui/LazyImage'
import { assetUrl } from '@/lib/asset'

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

interface NewsCardProps {
  post: NewsPost
  featured?: boolean
  home?: boolean
  preview?: NewsPreview
}

export interface NewsPreview {
  title: string
  excerpt: string
  category: string
  imageWidth: number
  imageHeight: number
}

export default function NewsCard({ post, featured = false, home = false, preview }: NewsCardProps) {
  if (home) {
    const title = preview?.title ?? post.title

    return (
      <article className="relative grid overflow-hidden rounded-3xl bg-card sm:min-h-[280px] sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] xl:min-h-[400px] xl:grid-cols-[260px_minmax(0,1fr)]">
        <div className="relative aspect-video overflow-hidden sm:aspect-auto">
          <img
            src={assetUrl(post.cover)}
            alt={`Cover art for ${title}`}
            width={preview?.imageWidth ?? 800}
            height={preview?.imageHeight ?? 450}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="grid grid-rows-[auto_1fr_auto] gap-5 p-6 xl:grid-rows-[minmax(136px,auto)_1fr_auto] xl:px-8 xl:py-9">
          <div>
            <p className="text-sm text-studio-muted">
              {preview?.category ?? getCategoryLabel(post.category)} · {post.readingTime} min read
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold leading-[1.15] text-white xl:text-[28px]">
              {title}
            </h3>
          </div>
          <p className="self-center text-base leading-normal text-studio-copy xl:self-start">{preview?.excerpt ?? post.excerpt}</p>
          <Link
            to={`/news/${post.id}`}
            aria-label={`Read the post: ${title}`}
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-sm font-semibold text-sun hover:underline"
          >
            Read the post <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </article>
    )
  }

  return (
    <Card className={`group flex h-full flex-col ${featured ? 'lg:flex-row' : ''}`}>
      <div
        className={`relative overflow-hidden ${
          featured ? 'lg:w-1/2' : ''
        } aspect-[16/9]`}
      >
        <LazyImage
          src={assetUrl(post.cover)}
          alt={post.title}
          className="transition-transform duration-700 group-hover:scale-110"
          ratioClassName="h-full w-full"
        />
        <div className="absolute left-4 top-4">
          <Badge tone="secondary">{getCategoryLabel(post.category)}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTime} min read
          </span>
        </div>

        <h3
          className={`font-display font-bold leading-tight text-white transition-colors group-hover:text-secondary ${
            featured ? 'text-2xl' : 'text-lg'
          }`}
        >
          <Link to={`/news/${post.id}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>

        <p className="flex-1 text-sm leading-relaxed text-slate-400">{post.excerpt}</p>

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs font-medium text-slate-500">By {post.author}</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
            Read more
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Card>
  )
}
