const MOBILE_PARTNERS = [
  { src: '/sobre/booking.png', alt: 'Booking.com', delay: '0s', mode: 'cover' as const },
  { src: '/sobre/expedia.png', alt: 'Expedia', delay: '1s', mode: 'cover' as const },
  { src: '/sobre/airbnb.png', alt: 'Airbnb', delay: '2s', mode: 'cover' as const },
  { src: '/sobre/vrbo.png', alt: 'VRBO', delay: '3s', mode: 'cover' as const },
  { src: '/sobre/google.png', alt: 'Google', delay: '4s', mode: 'contain' as const },
  { src: '/sobre/icone-ihmoveis.svg', alt: 'Ihmóveis', delay: '5s', mode: 'svg' as const },
]

const DESKTOP_PARTNERS = [
  { src: '/sobre/booking.png', alt: 'Booking.com', pos: 'top-8 left-6 xl:left-28 2xl:left-44', delay: '0s', mode: 'cover' as const },
  { src: '/sobre/airbnb.png', alt: 'Airbnb', pos: 'top-[42%] -translate-y-1/2 left-2 xl:left-16 2xl:left-28', delay: '2s', mode: 'cover' as const },
  { src: '/sobre/google.png', alt: 'Google', pos: 'bottom-8 left-8 xl:left-32 2xl:left-48', delay: '4s', mode: 'contain' as const },
  { src: '/sobre/expedia.png', alt: 'Expedia', pos: 'top-8 right-6 xl:right-28 2xl:right-44', delay: '1s', mode: 'cover' as const },
  { src: '/sobre/vrbo.png', alt: 'VRBO', pos: 'top-[42%] -translate-y-1/2 right-2 xl:right-16 2xl:right-28', delay: '3s', mode: 'cover' as const },
  { src: '/sobre/icone-ihmoveis.svg', alt: 'Ihmóveis', pos: 'bottom-8 right-8 xl:right-32 2xl:right-48', delay: '5s', mode: 'svg' as const },
]

function getImageClass(mode: 'cover' | 'contain' | 'svg') {
  if (mode === 'cover') {
    return 'w-full h-full object-cover'
  }
  if (mode === 'svg') {
    return 'w-full h-full object-contain scale-150'
  }
  return 'w-full h-full object-contain p-3'
}

export function PartnerLogos() {
  return (
    <>
      {/* Mobile / Tablet */}
      <div className="lg:hidden relative z-10 max-w-md sm:max-w-xl mx-auto">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-5 justify-items-center">
          {MOBILE_PARTNERS.map((partner) => (
            <div
              key={partner.alt}
              className="w-16 h-16 animate-float rounded-full bg-white border border-neutral-100 shadow-[0_10px_24px_-6px_rgba(0,0,0,0.12)] overflow-hidden flex items-center justify-center hover:scale-110 transition-transform duration-300"
              style={{ animationDelay: partner.delay }}
            >
              <img
                src={partner.src}
                alt={partner.alt}
                className={getImageClass(partner.mode)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop floating */}
      <div className="hidden lg:block w-full max-w-[1440px] absolute inset-0 mx-auto pointer-events-none">
        {DESKTOP_PARTNERS.map((partner) => (
          <div
            key={partner.alt}
            className={`absolute ${partner.pos} w-16 h-16 xl:w-20 xl:h-20 2xl:w-[88px] 2xl:h-[88px] animate-float pointer-events-auto rounded-full bg-white border border-neutral-100 shadow-[0_12px_28px_-6px_rgba(0,0,0,0.12)] overflow-hidden flex items-center justify-center hover:scale-110 transition-transform duration-300`}
            style={{ animationDelay: partner.delay }}
          >
            <img
              src={partner.src}
              alt={partner.alt}
              className={getImageClass(partner.mode)}
            />
          </div>
        ))}
      </div>
    </>
  )
}
