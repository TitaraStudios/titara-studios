import { Link } from 'react-router-dom'
import { featuredGames, getGameById } from '@/data/games'
import { assetUrl } from '@/lib/asset'

const sheruHighlights = [
  'Street fights, car chases and boss battles',
  'Dozens of costumes, cars, dances and finishers',
  '27 hidden easter eggs, no clues given',
]

const sheruScreenshotLabels = [
  'Sheru and his crew on the streets of Sonapur',
  'Sheru’s wardrobe and outfit selection',
  'The Sonapur speedway and its race controls',
  'Map of Sonapur and its islands',
]

export default function FeaturedShowcase() {
  const game = getGameById('sheru-bhai') ?? featuredGames[0]
  if (!game) return null

  const isSheru = game.id === 'sheru-bhai'
  const highlights = isSheru ? sheruHighlights : game.features?.slice(0, 3)
    .map(({ title, description }) => `${title} — ${description}`)
  const [mainImage = game.banner, ...thumbnails] = game.screenshots?.slice(0, 4) ?? []
  const gamePath = `/games/${game.id}`
  const playUrl = game.stores.googlePlay
  const hasPlayUrl = playUrl && /^https?:\/\/[^\s/]+/i.test(playUrl)

  function screenshotAlt(index: number) {
    return isSheru && game.screenshots?.length
      ? sheruScreenshotLabels[index]
      : `${game.title} ${game.screenshots?.length ? `gameplay screenshot ${index + 1}` : 'cover art'}`
  }

  return (
    <section className="home-featured text-featured-copy" aria-labelledby="featured-title">
      <div className="site-container grid items-start gap-8 pb-8 pt-16 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-10 xl:gap-[60px] xl:pb-4 xl:pt-24">
        <div>
          <img
            className="aspect-video w-full rounded-3xl border-[3px] border-gold object-cover"
            src={assetUrl(mainImage)}
            alt={screenshotAlt(0)}
            width={960}
            height={540}
            loading="lazy"
          />
          {thumbnails.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-3.5 xl:mt-6">
              {thumbnails.map((screenshot, index) => (
                <img
                  key={screenshot}
                  className="aspect-video w-full rounded-xl object-cover sm:rounded-2xl"
                  src={assetUrl(screenshot)}
                  alt={screenshotAlt(index + 1)}
                  width={960}
                  height={540}
                  loading="lazy"
                />
              ))}
            </div>
          )}
        </div>
        <div className="lg:pt-3">
          <p className="font-semibold text-gold">Next up from the studio</p>
          <h2 id="featured-title" className="home-heading mt-3 xl:max-w-[420px]">
            {game.title}
          </h2>
          <p className="mt-5 text-base leading-normal sm:text-lg xl:text-[19px]">
            {game.description}
          </p>
          {highlights && highlights.length > 0 && (
            <ul className="mt-7 space-y-3 text-base text-white">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[9px] size-2.5 shrink-0 rounded-full bg-gold" />
                  {highlight}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex flex-wrap gap-3.5 xl:mt-10">
            {hasPlayUrl ? (
              <a href={playUrl} target="_blank" rel="noopener noreferrer" className="studio-button studio-button-gold">
                Get it on Google Play
              </a>
            ) : (
              <Link to={gamePath} className="studio-button studio-button-gold">
                Coming soon to Google Play
              </Link>
            )}
            <Link to={gamePath} className="studio-button studio-button-outline">See the game</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
