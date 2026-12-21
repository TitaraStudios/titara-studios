import { Link } from 'react-router-dom'
import { games, getGameById } from '@/data/games'
import { assetUrl } from '@/lib/asset'

const heroCards = [
  { id: 'alien-smash', className: 'hero-banner-alien' },
  { id: 'couple-defense', className: 'hero-banner-couple' },
  { id: 'gloop-blaster', className: 'hero-banner-gloop' },
  { id: 'sheru-bhai', className: 'hero-banner-sheru' },
]

const facts = [
  { value: games.filter((game) => game.status === 'Released').length, label: 'games out now on Google Play' },
  { value: games.filter((game) => game.status === 'Coming Soon').length, label: 'more coming soon' },
  { value: 1, label: 'developer, start to finish' },
]

export default function Hero() {
  return (
    <section className="home-hero relative isolate overflow-hidden">
      <div className="site-container relative">
        <div className="hero-copy relative z-10">
          <p className="text-base font-medium text-studio-lavender lg:text-[17px]">
            Indie game studio from India · Made in Unity
          </p>
          <h1 className="hero-title mt-4 font-display font-bold text-white">
            Games you keep <br className="hidden xl:block" />coming back to.
          </h1>
          <p className="mt-7 max-w-[520px] text-base leading-normal sm:text-lg xl:text-[19px]">
            Titara Studios is a founder-led studio making mobile games for Android — from a 3D
            open-world lion don to one-finger puzzles with a thousand levels.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Link to="/games" className="studio-button studio-button-sun">Explore our games</Link>
            <Link to="/contact" className="studio-button studio-button-outline">Contact the studio</Link>
          </div>
          <ul className="hero-facts mt-10 grid max-w-[536px] grid-cols-3 gap-3 xl:mt-14">
            {facts.map(({ value, label }) => (
              <li key={label} className="flex flex-col items-start gap-x-2.5 sm:flex-row sm:items-center">
                <span className="font-display text-[34px] font-bold leading-none text-sun xl:text-[40px]">
                  {value}
                </span>
                <span className="max-w-[116px] text-xs leading-tight text-studio-lavender sm:text-sm">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-art">
          {heroCards.map(({ id, className }) => {
            const game = getGameById(id)
            if (!game) return null

            return (
              <img
                key={id}
                className={`hero-banner image-frame ${className}`}
                src={assetUrl(game.banner)}
                alt={`${game.title} cover art`}
                width={1280}
                height={720}
                fetchPriority={id === 'sheru-bhai' ? 'high' : undefined}
              />
            )
          })}
          <span className="hero-sticker absolute rounded-full bg-status-soon font-semibold text-sun-ink">
            Coming soon
          </span>
        </div>
      </div>
    </section>
  )
}
