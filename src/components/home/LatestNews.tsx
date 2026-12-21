import { Link } from 'react-router-dom'
import NewsCard, { type NewsPreview } from '@/components/news/NewsCard'
import { newsPosts } from '@/data/news'

const previews: Record<string, NewsPreview> = {
  'a-new-journey-begins': {
    title: 'A new journey begins',
    excerpt: 'Titara Studios is officially open — what we make, how we work and what comes next.',
    category: 'Announcement',
    imageWidth: 1369,
    imageHeight: 1149,
  },
  'monster-cubes-sneak-peek': {
    title: 'Sneak peek: Monster Cubes',
    excerpt: 'A first look at the merge-puzzle game where every swipe feels satisfying.',
    category: 'Dev log',
    imageWidth: 800,
    imageHeight: 800,
  },
}

export default function LatestNews() {
  return (
    <section className="site-container pb-12 pt-16 xl:pt-24" aria-labelledby="news-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="news-title" className="home-heading">From the studio</h2>
        <Link to="/news" className="studio-button studio-button-outline studio-button-small">All news</Link>
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-2 xl:mt-11">
        {newsPosts.slice(0, 2).map((post) => (
          <NewsCard key={post.id} post={post} home preview={previews[post.id]} />
        ))}
      </div>
    </section>
  )
}
