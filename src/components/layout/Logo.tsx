import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { assetUrl } from '@/lib/asset'

export default function Logo({ className, inFooter = false }: { className?: string; inFooter?: boolean }) {
  const [errored, setErrored] = useState(false)

  return (
    <Link
      to="/"
      aria-label="Titara Studios home"
      className={cn(
        'inline-flex min-h-11 w-fit items-center gap-3 rounded-[10px] font-display text-xl font-bold text-white',
        className,
      )}
    >
      {errored ? (
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-sun text-night">
          T
        </span>
      ) : (
        <img
          src={assetUrl('/logo.png')}
          alt="Titara Studios logo"
          width={40}
          height={40}
          loading={inFooter ? 'lazy' : undefined}
          onError={() => setErrored(true)}
          className={cn('shrink-0 rounded-[10px] bg-white object-contain', inFooter && 'size-12')}
        />
      )}
      Titara Studios
    </Link>
  )
}
