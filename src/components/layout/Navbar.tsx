import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks } from '@/data/navigation'
import { cn } from '@/lib/cn'
import ThemeToggle from '@/components/ui/ThemeToggle'
import Logo from './Logo'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        document.getElementById('mobile-menu-toggle')?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [mobileOpen])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b text-white transition-colors duration-200',
        scrolled || mobileOpen || location.pathname !== '/'
          ? 'border-white/10 bg-night/[.96] backdrop-blur-xl'
          : 'border-transparent bg-transparent',
      )}
    >
      <div className="site-container relative flex h-16 items-center justify-between gap-2 lg:h-[81px]">
        <Logo />

        <nav
          className="hidden items-center gap-6 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2 xl:left-[52%] xl:gap-10"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => cn(
                'inline-flex min-h-11 min-w-11 items-center justify-center text-[15px] font-medium transition-colors hover:text-white',
                isActive ? 'text-white underline decoration-sun underline-offset-8' : 'text-studio-copy',
              )}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 lg:gap-2">
          <ThemeToggle className="border-transparent bg-transparent" />
          <Link to="/games" className="studio-button studio-button-sun studio-button-small hidden lg:inline-flex">
            Play our games
          </Link>
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="grid size-11 place-items-center rounded-full border border-white/15 text-white lg:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        hidden={!mobileOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-night lg:hidden"
        aria-label="Mobile"
      >
        <div className="site-container flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => cn(
                'flex min-h-11 items-center rounded-xl px-4 font-medium transition-colors',
                isActive ? 'bg-card text-white' : 'text-studio-copy hover:bg-chip hover:text-white',
              )}
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/games"
            onClick={() => setMobileOpen(false)}
            className="studio-button studio-button-sun mt-2 self-start"
          >
            Play our games
          </Link>
        </div>
      </nav>
    </header>
  )
}
