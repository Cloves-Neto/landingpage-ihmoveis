interface HighlightWordProps {
  children: React.ReactNode
  decoration?: 'underline' | 'ellipse'
}

export function HighlightWord({ children, decoration = 'underline' }: HighlightWordProps) {
  return (
    <span className="relative inline-block">
      <span className="text-[#FF6B00]">{children}</span>
      {decoration === 'underline' ? (
        <svg
          className="absolute -bottom-2 left-0 w-full"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,7 Q25,3 50,7 T100,7"
            stroke="#FFB800"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg
          className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)]"
          viewBox="0 0 200 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <ellipse
            cx="100"
            cy="30"
            rx="95"
            ry="27"
            stroke="#FFB800"
            strokeWidth="3.5"
            fill="none"
            opacity="0.55"
          />
        </svg>
      )}
    </span>
  )
}
