import { contactEmail, socialLinks } from '@/data/navigation'

const discordUrl = socialLinks.find((link) => link.label === 'Discord')?.href

export default function CTASection() {
  return (
    <section className="bg-sun text-sun-ink" aria-labelledby="community-title">
      <div className="site-container grid items-center gap-8 py-16 lg:grid-cols-2 lg:py-[90px]">
        <div className="max-w-[550px]">
          <h2 id="community-title" className="home-heading text-sun-ink">Be first to play the next one.</h2>
          <p className="mt-4 max-w-[530px] text-base leading-normal sm:text-lg">
            Join the Discord for playtest invites, launch dates and behind-the-scenes builds.
          </p>
        </div>
        <div className="flex flex-wrap gap-3.5 lg:-translate-y-4 lg:justify-center">
          {discordUrl && (
            <a
              href={discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-button bg-sun-ink text-white hover:bg-night"
            >
              Join our Discord
            </a>
          )}
          <a
            href={`mailto:${contactEmail}`}
            className="studio-button border-sun-ink/45 text-sun-ink hover:bg-sun-ink/10"
          >
            Email the studio
          </a>
        </div>
      </div>
    </section>
  )
}
