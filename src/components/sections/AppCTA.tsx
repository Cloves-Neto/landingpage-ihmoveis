import { StoreBadge } from '../shared/StoreBadge'
import { SectionContainer } from '../layout/SectionContainer'
import { Reveal } from '../shared/Reveal'

export function AppCTA() {
  return (
    <section id="app" className="bg-white py-14 md:py-24 scroll-mt-20 md:scroll-mt-24">
      <SectionContainer>
        <Reveal>
          <div className="bg-[#111111] rounded-3xl md:rounded-[2.5rem] p-6 sm:p-10 lg:p-12 xl:p-16 lg:h-[440px] xl:h-[520px] relative overflow-hidden shadow-2xl flex items-center">
        {/* Blobs decorativos */}
        <div
          className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#FF6B00]/25 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-[#FFB800]/15 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="w-full lg:w-3/5 space-y-5 xl:space-y-8">
            <h2 className="text-2xl sm:text-4xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white leading-[1.12] tracking-tight">
              Pronto para simplificar sua rotina?{' '}
              <span className="text-[#FFB800]">Baixe nosso app agora!</span>
            </h2>
            <div className="flex justify-start flex-wrap gap-3">
              <StoreBadge store="apple" variant="pill" />
              <StoreBadge store="google" variant="pill" />
            </div>
          </div>

          <div className="hidden lg:block lg:w-2/5">
            <img
              src="/mockup.png"
              alt="Ihmóveis App Mockup"
              className="w-60 xl:w-72 2xl:w-80 h-auto drop-shadow-2xl lg:absolute lg:top-[85px] xl:top-[105px] lg:right-8 xl:right-14 select-none"
            />
          </div>
          </div>
        </div>
        </Reveal>
      </SectionContainer>
    </section>
  )
}
