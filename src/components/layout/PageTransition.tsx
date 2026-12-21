import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { pageTransition } from '@/lib/animations'
import { cn } from '@/lib/cn'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/** Wraps each page so route changes fade + slide smoothly via AnimatePresence. */
export default function PageTransition({ children, className }: { children: ReactNode; className?: string }) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <motion.main
      variants={pageTransition}
      initial={reducedMotion ? false : 'initial'}
      animate="animate"
      exit={reducedMotion ? undefined : 'exit'}
      className={cn('min-h-[60vh]', className)}
    >
      {children}
    </motion.main>
  )
}
