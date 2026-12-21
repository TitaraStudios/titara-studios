import { Link } from 'react-router-dom'
import Logo from './Logo'
import { footerLinks, socialLinks, contactEmail } from '@/data/navigation'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-footer text-studio-muted">
      <div className="site-container pb-4 pt-12 lg:pt-20">
        <div className="grid grid-cols-2 items-start gap-x-6 gap-y-7 md:grid-cols-[2fr_repeat(3,1fr)] lg:grid-cols-[2.33fr_repeat(3,1fr)]">
          <div className="col-span-2 md:col-auto">
            <Logo inFooter />
            <p className="mt-3 text-base">Mobile games made with care in Unity.</p>
            <div className="-ml-2 mt-3 flex flex-wrap">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full transition-colors hover:bg-white/5 hover:text-white"
                >
                  <Icon aria-hidden="true" className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((column) => (
            <div key={column.heading}>
              <h2 className="text-sm font-semibold leading-6 text-white">{column.heading}</h2>
              <ul className="mt-1">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex min-h-11 min-w-11 items-center rounded-sm text-sm transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 border-t border-white/10 text-sm text-studio-faint">
          <p className="my-3">© {year} Titara Studios</p>
          <a
            href={`mailto:${contactEmail}`}
            className="inline-flex min-h-11 items-center rounded-sm transition-colors hover:text-white"
          >
            {contactEmail}
          </a>
        </div>
      </div>
    </footer>
  )
}
