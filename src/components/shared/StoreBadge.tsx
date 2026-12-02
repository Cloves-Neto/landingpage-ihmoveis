import { Apple, Play } from 'lucide-react'

interface StoreBadgeProps {
  store: 'apple' | 'google'
  variant?: 'light' | 'dark' | 'pill'
  href?: string
}

export function StoreBadge({ store, variant = 'light', href = '#app' }: StoreBadgeProps) {
  const isApple = store === 'apple'

  if (variant === 'pill') {
    return (
      <a
        href={href}
        className="inline-flex items-center gap-2 bg-white hover:bg-[#FFB800] text-[#111111] px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-semibold transition-colors shadow-lg"
      >
        {isApple ? (
          <Apple className="w-5 h-5" />
        ) : (
          <Play className="w-4 h-4 fill-current" />
        )}
        <span>{isApple ? 'App store' : 'Google play'}</span>
      </a>
    )
  }

  if (variant === 'dark') {
    return (
      <a
        href={href}
        className="inline-flex items-center gap-2.5 bg-[#111111] hover:bg-[#1F1F1F] text-white px-4 py-2.5 rounded-lg transition-colors border border-white/10"
      >
        {isApple ? (
          <Apple className="w-5 h-5 flex-shrink-0 text-white" />
        ) : (
          <Play className="w-5 h-5 flex-shrink-0 fill-white text-white" />
        )}
        <div className="flex flex-col text-left">
          <span className="text-[10px] leading-none text-white/70">
            {isApple ? 'Download on the' : 'GET IT ON'}
          </span>
          <span className="text-sm font-semibold leading-none mt-0.5">
            {isApple ? 'App Store' : 'Google Play'}
          </span>
        </div>
      </a>
    )
  }

  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 ${
        isApple ? 'px-3.5' : 'px-5'
      } py-3 rounded-xl bg-white hover:bg-[#FFB800] text-[#111111] shadow-md transition-colors`}
    >
      {isApple ? (
        <Apple className="w-5 h-5 flex-shrink-0" />
      ) : (
        <Play className="w-5 h-5 flex-shrink-0 fill-current" />
      )}
      <div className="flex flex-col text-left">
        <span className="text-[10px] leading-none opacity-80">
          {isApple ? 'Download on the' : 'GET IT ON'}
        </span>
        <span className="text-base font-semibold leading-none mt-0.5">
          {isApple ? 'App Store' : 'Google Play'}
        </span>
      </div>
    </a>
  )
}
