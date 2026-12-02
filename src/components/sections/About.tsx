import { PartnerLogos } from '../shared/PartnerLogos'
import { SectionContainer } from '../layout/SectionContainer'
import { Reveal } from '../shared/Reveal'

export function About() {
  return (
    <SectionContainer
      as="section"
      id="about"
      className="relative py-20 md:py-28 lg:min-h-[460px] flex flex-col justify-center scroll-mt-20 md:scroll-mt-24"
    >
      <Reveal className="relative z-10 max-w-3xl mx-auto text-center mb-12 lg:mb-0">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#111111] mb-6 leading-[1.12] tracking-tight">
          Sobre <span className="text-[#FF6B00]">Nós</span>
        </h2>
        <div className="space-y-5 text-base sm:text-lg md:text-xl text-neutral-600 leading-relaxed max-w-2xl mx-auto">
          <p>
            Na <strong className="text-[#111111]">Ihmóveis</strong>, unimos estilo e tecnologia para redefinir a gestão de aluguéis por temporada. Diga adeus à burocracia e olá para a elegância contemporânea e lucros maximizados.
          </p>
          <p>
            Nossas soluções inovadoras misturam funcionalidade e automação, transformando seu espaço para refletir o viver moderno.
          </p>
        </div>
      </Reveal>

      <PartnerLogos />
    </SectionContainer>
  )
}
