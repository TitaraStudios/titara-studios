import { Link } from 'react-router-dom'
import { assetUrl } from '@/lib/asset'

const studioFacts = [
  ['Engine', 'Unity'],
  ['Platforms', 'Android first'],
  ['Based in', 'India, working remotely'],
]

const studioScreens = [
  { name: 'tb-2', className: 'studio-phone-1', alt: 'Colorful trains on a Train Brain puzzle board' },
  { name: 'rp-1', className: 'studio-phone-2', alt: 'A star-shaped challenge in Rope Puzzle' },
  { name: 'gb-1', className: 'studio-phone-3', alt: 'Gloop Blaster’s main menu and upgrade buttons' },
  { name: 'as-3', className: 'studio-phone-4', alt: 'The planet selection screen in Alien Smash' },
]

export default function AboutPreview() {
  return (
    <section className="overflow-hidden bg-night-2" aria-labelledby="studio-title">
      <div className="site-container studio-layout relative grid items-start gap-8 py-16 lg:block lg:py-24 xl:py-[118px]">
        <div className="studio-copy relative z-10">
          <p className="font-semibold text-cyan">About the studio</p>
          <h2 id="studio-title" className="home-heading mt-3">
            One developer.<br />Every part of the game.
          </h2>
          <p className="mt-7 max-w-[520px] text-base leading-normal sm:text-lg xl:mt-9">
            Titara Studios is founded and run by Santhosh, a game developer with an M.Sc. in Game
            Technology. Design, Unity code, art direction, sound and that last ten percent of polish
            all happen in one place — so every game ships feeling finished.
          </p>
          <dl className="mt-5 max-w-[520px]">
            {studioFacts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[minmax(85px,31%)_1fr] border-b border-white/10 py-3.5">
                <dt className="text-sm text-studio-muted lg:text-base">{label}</dt>
                <dd className="text-sm font-medium text-white lg:text-base">{value}</dd>
              </div>
            ))}
          </dl>
          <Link to="/about" className="studio-button mt-8 bg-cyan text-night hover:bg-secondary-400">
            Meet the founder
          </Link>
        </div>

        <div className="studio-art">
          {studioScreens.map(({ name, alt, className }) => (
            <img
              key={name}
              src={assetUrl(`/assets/games/screenshots/${name}.webp`)}
              alt={alt}
              width={960}
              height={540}
              loading="lazy"
              className={`studio-phone image-frame ${className}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
