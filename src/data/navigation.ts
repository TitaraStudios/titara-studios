import { Instagram, Linkedin } from 'lucide-react'
import { DiscordIcon } from '@/components/icons/DiscordIcon'
import { games } from '@/data/games'
import type { NavLink, SocialLink } from '@/types'

export const navLinks: NavLink[] = [
  { label: 'Games', to: '/games' },
  { label: 'About', to: '/about' },
  { label: 'News', to: '/news' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]

export const footerLinks: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Games',
    links: [
      ...games
        .filter((game) => game.status === 'Released' || game.status === 'Coming Soon')
        .slice(0, 5)
        .sort((first, second) => Number(first.status === 'Released') - Number(second.status === 'Released'))
        .map((game) => ({ label: game.title, to: `/games/${game.id}` })),
      { label: 'All games', to: '/games' },
    ],
  },
  {
    heading: 'Studio',
    links: [
      { label: 'About', to: '/about' },
      { label: 'News', to: '/news' },
      { label: 'Careers', to: '/careers' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy policy', to: '/privacy' },
      { label: 'Terms of service', to: '/terms' },
      { label: 'Support', to: '/contact' },
    ],
  },
]

export const socialLinks: SocialLink[] = [
  { label: 'Discord', href: 'https://discord.gg/titarastudios', icon: DiscordIcon },
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
]

export const contactEmail = 'titarastudios@gmail.com'
export const supportEmail = 'titarastudios@gmail.com'
