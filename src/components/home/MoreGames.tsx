import { useState } from 'react'
import { Link } from 'react-router-dom'
import { featuredGames, games, getGameById } from '@/data/games'
import { assetUrl } from '@/lib/asset'
import { cn } from '@/lib/cn'
import type { Game, ReleaseStatus } from '@/types'

const filters = [
  { label: 'All', status: 'all' },
  { label: 'Out now', status: 'Released' },
  { label: 'Coming soon', status: 'Coming Soon' },
  { label: 'In development', status: 'In Development' },
] as const

const statusStyles: Record<ReleaseStatus, { label: string; className: string }> = {
  Released: { label: 'Out now', className: 'bg-status-released/[.16] text-status-released' },
  'Coming Soon': { label: 'Coming soon', className: 'bg-status-soon/[.16] text-status-soon' },
  'In Development': { label: 'In development', className: 'bg-status-development/[.16] text-status-development' },
  'Early Access': { label: 'Early access', className: 'bg-status-early-access/[.16] text-status-early-access' },
}

const previewOrder = ['gloop-blaster', 'train-brain', 'rope-puzzle', 'alien-smash', 'couple-defense', 'blockture']
const showcasedGame = getGameById('sheru-bhai') ?? featuredGames[0]
const otherGames = games.filter((game) => game.id !== showcasedGame?.id)
const countWords = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']
const releasedCount = games.filter((game) => game.status === 'Released').length
const releasedLabel = countWords[releasedCount] ?? String(releasedCount)
const orderedGames = [
  ...previewOrder.map((id) => otherGames.find((game) => game.id === id)).filter((game): game is Game => !!game),
  ...otherGames.filter((game) => !previewOrder.includes(game.id) && !game.banner.endsWith('.svg')),
  ...otherGames.filter((game) => !previewOrder.includes(game.id) && game.banner.endsWith('.svg')),
]

function GamePreviewCard({ game }: { game: Game }) {
  const status = statusStyles[game.status]

  return (
    <Link
      to={`/games/${game.id}`}
      className="block h-full overflow-hidden rounded-3xl bg-card transition-[transform,box-shadow] hover:shadow-card-hover motion-safe:hover:-translate-y-1"
    >
      <img
        src={assetUrl(game.banner)}
        alt={`${game.title} cover art`}
        width={1280}
        height={720}
        loading="lazy"
        className="aspect-video w-full object-cover"
      />
      <div className="relative px-6 pb-6 pt-14">
        <img
          src={assetUrl(game.logo)}
          alt={`${game.title} logo`}
          width={64}
          height={64}
          loading="lazy"
          className="absolute -top-6 left-6 size-16 rounded-2xl border-4 border-card bg-card object-cover"
        />
        <h3 className="font-display text-xl font-bold leading-tight text-white lg:text-2xl">{game.title}</h3>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
          <p className="text-sm text-studio-muted lg:text-[15px]">{game.genre}</p>
          <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', status.className)}>
            {status.label}
          </span>
        </div>
      </div>
    </Link>
  )
}

export default function MoreGames() {
  const [filter, setFilter] = useState<(typeof filters)[number]['status']>('all')
  const visibleGames = filter === 'all'
    ? orderedGames.slice(0, 6)
    : orderedGames.filter((game) => game.status === filter)

  return (
    <section className="site-container pb-16 pt-16 lg:pb-[92px] lg:pt-[100px]" aria-labelledby="games-title">
      <h2 id="games-title" className="home-heading">Every game we make</h2>
      <p className="mt-1.5 text-base text-studio-muted lg:text-lg">
        {releasedLabel} out now on Google Play, more on the way. Tap a game for screenshots, trailers and store links.
      </p>
      <div className="mb-8 mt-8 flex flex-wrap gap-2.5 lg:mb-10 lg:mt-11" role="group" aria-label="Filter games by release status">
        {filters.map(({ label, status }) => (
          <button
            key={status}
            type="button"
            aria-pressed={filter === status}
            onClick={() => setFilter(status)}
            className={cn(
              'studio-button studio-button-small',
              filter === status ? 'bg-white text-night' : 'bg-chip text-studio-copy hover:bg-card hover:text-white',
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{visibleGames.length} games shown</p>
      {visibleGames.length ? (
        <ul className="grid gap-6 min-[520px]:grid-cols-2 lg:grid-cols-3">
          {visibleGames.map((game) => (
            <li key={game.id}><GamePreviewCard game={game} /></li>
          ))}
        </ul>
      ) : (
        <p className="text-studio-muted">No games match this filter yet.</p>
      )}
      <div className="mt-10 flex justify-center lg:mt-12">
        <Link to="/games" className="studio-button bg-white text-night hover:bg-studio-copy">
          See all {games.length} games
        </Link>
      </div>
    </section>
  )
}
