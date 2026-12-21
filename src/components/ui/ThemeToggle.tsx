import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'
import { cn } from '@/lib/cn'

export default function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const Icon = isDark ? Moon : Sun

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={cn(
        'grid size-11 place-items-center rounded-full border border-white/10 bg-white/5 text-studio-copy transition-colors hover:border-white/25 hover:text-white',
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-[17px]" />
    </button>
  )
}
