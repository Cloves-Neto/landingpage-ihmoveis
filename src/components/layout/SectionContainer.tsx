import type { ReactNode } from 'react'

interface SectionContainerProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'section'
  id?: string
}

export function SectionContainer({
  children,
  className = '',
  as: Component = 'div',
  id,
}: SectionContainerProps) {
  return (
    <Component
      id={id}
      className={`w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 ${className}`.trim()}
    >
      {children}
    </Component>
  )
}
