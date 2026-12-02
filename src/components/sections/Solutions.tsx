import { useEffect, useRef, useState } from 'react'
import {
  DollarSign,
  LayoutDashboard,
  MessageCircle,
  SquareCheckBig,
  Tag,
  TrendingUp,
} from 'lucide-react'
import { SectionContainer } from '../layout/SectionContainer'
import { Reveal } from '../shared/Reveal'

const SOLUTIONS = [
  {
    icon: Tag,
    title: 'Precificação inteligente',
    span: 'sm:col-span-1 lg:col-span-2',
    mobileDescription: (
      <>
        Ajustamos automaticamente o valor das diárias conforme demanda, sazonalidade e região para maximizar sua receita.
      </>
    ),
    description: (
      <>
        Ajustamos automaticamente os valores das diárias conforme demanda, sazonalidade e região para maximizar sua receita em cada período do ano.
      </>
    ),
    tags: [],
  },
  {
    icon: DollarSign,
    title: 'Repasses rápidos e sem surpresas',
    span: 'sm:col-span-1 lg:col-span-2',
    mobileDescription: (
      <>
        Receba em até 5 dias úteis após o repasse das plataformas.{' '}
        <strong className="text-[#FF6B00]">Rápido, transparente e sem burocracia.</strong>
      </>
    ),
    description: (
      <>
        Pagamos você em até 5 dias úteis após o repasse das plataformas.{' '}
        <strong className="text-[#FF6B00]">Rápido, transparente e sem burocracia</strong>, com extrato detalhado de cada reserva.
      </>
    ),
    tags: [],
  },
  {
    icon: TrendingUp,
    title: 'Divulgação estratégica',
    span: 'sm:col-span-2 lg:col-span-2',
    mobileDescription: (
      <>
        <strong className="text-[#FF6B00]">Fotos profissionais</strong>, descrições otimizadas e presença nos principais portais com máxima visibilidade.
      </>
    ),
    description: (
      <>
        Você ganha <strong className="text-[#FF6B00]">fotos profissionais</strong> do seu imóvel,{' '}
        <strong className="text-[#FF6B00]">descrições otimizadas</strong> e presença nas principais plataformas com{' '}
        <strong className="text-[#FF6B00]">máxima visibilidade</strong> (Airbnb, Booking, VRBO e Google).
      </>
    ),
    tags: [],
  },
  {
    icon: SquareCheckBig,
    title: 'Segurança e confiança',
    span: 'sm:col-span-1 lg:col-span-3',
    mobileDescription: (
      <>
        Proteção do seu patrimônio com verificação de hóspedes, vistorias padronizadas e{' '}
        <strong className="text-[#FF6B00]">serviço transparente</strong>.
      </>
    ),
    description: (
      <>
        Priorizamos a proteção do seu patrimônio com verificação rigorosa de hóspedes, vistorias padronizadas de entrada e saída e um{' '}
        <strong className="text-[#FF6B00]">serviço transparente e profissional</strong> do início ao fim de cada estadia.
      </>
    ),
    tags: ['Vistoria fotográfica', 'Verificação de hóspedes', 'Suporte patrimonial'],
  },
  {
    icon: MessageCircle,
    title: 'Atendimento digital',
    span: 'sm:col-span-1 lg:col-span-3',
    mobileDescription: (
      <>
        Cuidamos de toda a <strong className="text-[#FF6B00]">comunicação com os hóspedes</strong> para que você não tenha sobrecarga administrativa.
      </>
    ),
    description: (
      <>
        Nossa equipe cuida de toda a <strong className="text-[#FF6B00]">comunicação com os hóspedes</strong> antes, durante e após o check-out, respondendo dúvidas rapidamente para que você não precise lidar com a{' '}
        <strong className="text-[#FF6B00]">sobrecarga administrativa</strong>.
      </>
    ),
    tags: ['Suporte 7 dias', 'Check-in assistido', 'Respostas rápidas'],
  },
  {
    icon: LayoutDashboard,
    title: 'Portal do proprietário',
    span: 'sm:col-span-2 lg:col-span-6',
    mobileDescription: (
      <>
        Acompanhe <strong className="text-[#FF6B00]">reservas, calendário sincronizado</strong> e ganhos em tempo real pelo painel exclusivo.
      </>
    ),
    description: (
      <>
        Acompanhe <strong className="text-[#FF6B00]">resultados, reservas, sincronização do calendário</strong> e{' '}
        <strong className="text-[#FF6B00]">ganhos em tempo real</strong> pelo painel exclusivo do proprietário da Ihmóveis. Tenha visibilidade completa sobre taxa de ocupação, histórico de repasses, desempenho por temporada e bloqueie datas para uso pessoal em poucos cliques.
      </>
    ),
    tags: [
      'Relatórios financeiros',
      'Calendário unificado',
      'Extratos de repasse',
      'Bloqueio de datas',
      'Acesso 24/7 pelo app',
    ],
  },
]

export function Solutions() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [activeSlide, setActiveSlide] = useState(0)

  // Carrossel automático a cada 10s no mobile (com scroll manual liberado)
  useEffect(() => {
    const timer = window.setInterval(() => {
      const el = carouselRef.current
      if (!el || el.offsetParent === null) return

      setActiveSlide((prev) => {
        const next = (prev + 1) % SOLUTIONS.length
        const targetChild = el.children[next] as HTMLElement | undefined
        if (targetChild) {
          el.scrollTo({
            left: targetChild.offsetLeft - el.offsetLeft,
            behavior: 'smooth',
          })
        }
        return next
      })
    }, 10000)

    return () => window.clearInterval(timer)
  }, [])

  const handleMobileScroll = () => {
    const el = carouselRef.current
    if (!el) return
    const firstChild = el.children[0] as HTMLElement | undefined
    if (!firstChild) return
    const cardWidth = firstChild.offsetWidth + 16
    const index = Math.round(el.scrollLeft / cardWidth)
    if (index >= 0 && index < SOLUTIONS.length) {
      setActiveSlide(index)
    }
  }

  const scrollToSlide = (index: number) => {
    const el = carouselRef.current
    if (!el) return
    const targetChild = el.children[index] as HTMLElement | undefined
    if (targetChild) {
      el.scrollTo({
        left: targetChild.offsetLeft - el.offsetLeft,
        behavior: 'smooth',
      })
      setActiveSlide(index)
    }
  }

  return (
    <section id="features" className="bg-white py-20 md:py-28 scroll-mt-20 md:scroll-mt-24">
      <SectionContainer>
        <Reveal className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#111111] mb-4 leading-[1.12] tracking-tight">
            Todas as nossas <span className="text-[#FF6B00]">soluções</span> para simplificar a gestão
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-neutral-600">
            Nossa gestão cuida de cada detalhe para que você tenha{' '}
            <span className="font-semibold text-[#FF6B00]">rentabilidade</span>,{' '}
            <span className="font-semibold text-[#FF6B00]">transparência</span> e{' '}
            <span className="font-semibold text-[#FF6B00]">tranquilidade</span>.
          </p>
        </Reveal>

        {/* Mobile: Carrossel automático 10s com scroll manual liberado e sem badges */}
        <div className="md:hidden">
          <div
            ref={carouselRef}
            onScroll={handleMobileScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4"
          >
            {SOLUTIONS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="snap-center flex-shrink-0 w-[84%] min-h-[196px] rounded-3xl p-5 bg-white border border-neutral-200/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-3">
                      <div className="w-11 h-11 bg-transparent border border-[#FF6B00] rounded-2xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#FF6B00]" />
                      </div>
                      <h3 className="text-base font-bold text-[#111111] leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {item.mobileDescription}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Indicadores */}
          <div className="flex items-center justify-center gap-2 mt-3">
            {SOLUTIONS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Ir para ${item.title}`}
                className={`h-2 rounded-full transition-all ${
                  activeSlide === idx ? 'w-6 bg-[#FF6B00]' : 'w-2 bg-neutral-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Tablet / Desktop: Bento Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-5">
          {SOLUTIONS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className={`${item.span} relative overflow-hidden rounded-3xl p-6 sm:p-7 bg-white border border-neutral-200/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.10)] transition-all duration-300 group`}
              >
                <div className="relative z-10 flex items-start gap-4 sm:gap-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-transparent border border-[#FF6B00] rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-[#FF6B00]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-[#111111] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>

                    {item.tags.length > 0 && (
                      <div className="hidden md:flex flex-wrap gap-2 mt-4">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-[#FFF7ED] border border-[#FF6B00]/20 text-xs font-semibold text-[#111111]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </SectionContainer>
    </section>
  )
}
