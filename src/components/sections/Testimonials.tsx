import { MessageCircle, Quote, Star } from 'lucide-react'
import { SectionContainer } from '../layout/SectionContainer'
import { Reveal } from '../shared/Reveal'

const TESTIMONIALS = [
  {
    initial: 'A',
    name: 'Andréa',
    property: 'Studio em São Paulo (SP)',
    rating: '5.0',
    source: 'google' as const,
    text: 'Conheci a Ihmóveis através de um contato da empresa me convidando para fazer uma experiência. Minhas locações aumentaram mais do que o dobro do que eu sempre aluguei. Hoje fico muito poucos dias com o Studio sem locar.',
  },
  {
    initial: 'M',
    name: 'Manoel',
    property: 'Casa em Ubatuba (SP)',
    rating: '5.0',
    source: 'chat' as const,
    text: 'Cheguei a alugar em épocas que eu nem alugava antes. Tudo o que é combinado, é cumprido. Indico pra quem quiser entrar na Ihmóveis: podem ficar tranquilos. Sempre que precisamos, os atendentes estão prontos para ajudar.',
  },
  {
    initial: 'A',
    name: 'Alberto',
    property: 'Imóvel em Indaiatuba (SP)',
    rating: '5.0',
    source: 'google' as const,
    text: 'Antes eu alugava minha propriedade por outro aplicativo, mas tinha muita dificuldade de comunicação. A equipe da Ihmóveis sempre dá retorno, está divulgando o imóvel e buscando ocupação constante. Estou muito contente.',
  },
  {
    initial: 'C',
    name: 'Camila',
    property: 'Cobertura em Florianópolis (SC)',
    rating: '5.0',
    source: 'chat' as const,
    text: 'A precificação dinâmica fez toda a diferença na alta e na baixa temporada. Consigo acompanhar cada repasse e reserva pelo aplicativo com total transparência e sem dor de cabeça.',
  },
  {
    initial: 'R',
    name: 'Ricardo',
    property: 'Apartamento em Gramado (RS)',
    rating: '4.9',
    source: 'google' as const,
    text: 'As fotos profissionais valorizaram muito o anúncio no Airbnb e no Booking. Em menos de dois meses nossa taxa de ocupação saltou e os hóspedes sempre elogiam o atendimento.',
  },
  {
    initial: 'P',
    name: 'Patrícia',
    property: 'Chalé em Campos do Jordão (SP)',
    rating: '5.0',
    source: 'chat' as const,
    text: 'Antes eu perdia horas respondendo mensagens de hóspedes. Agora a equipe da Ihmóveis cuida de tudo pelo atendimento digital e eu só acompanho os resultados no painel do proprietário.',
  },
]

export function Testimonials() {
  const trackItems = [
    ...TESTIMONIALS.map((item, idx) => ({ ...item, key: `orig-${idx}`, isDuplicate: false })),
    ...TESTIMONIALS.map((item, idx) => ({ ...item, key: `dup-${idx}`, isDuplicate: true })),
  ]

  return (
    <section className="bg-white py-20 md:py-28 overflow-hidden">
      <SectionContainer>
        <Reveal className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#111111] mb-4 leading-[1.12] tracking-tight">
            Resultados que inspiram <span className="text-[#FF6B00]">confiança</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-neutral-600">
            Proprietários que já transformaram seus imóveis com a nossa gestão.
          </p>
        </Reveal>

        {/* Carrossel infinito centralizado no container (3 cards visíveis no desktop) */}
        <div className="relative overflow-hidden py-4">
          {/* Edge fade masks */}
          <div
            className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10"
            aria-hidden="true"
          />

          <div className="flex gap-5 w-max animate-scroll-right">
            {trackItems.map((t) => (
              <article
                key={t.key}
                aria-hidden={t.isDuplicate || undefined}
                className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[305px] xl:w-[390px] 2xl:w-[420px] relative overflow-hidden bg-white rounded-2xl border border-[#FF6B00]/20 shadow-[0_8px_24px_-6px_rgba(255,107,0,0.08)] p-5 xl:p-6 flex flex-col justify-between gap-5"
              >
                {/* Aspas cinza de fundo */}
                <Quote
                  className="absolute top-4 right-5 w-16 h-16 text-neutral-100 pointer-events-none select-none"
                  aria-hidden="true"
                />

                {/* Topo: Estrelas + Origem (Google ou Chat) */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#FFB800] text-[#FFB800]" />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-[#111111] ml-1">{t.rating}</span>
                  </div>

                  {t.source === 'google' ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAFAFA] border border-neutral-200/80 text-[11px] font-semibold text-neutral-600">
                      <img
                        src="/sobre/google.png"
                        alt="Google"
                        className="w-3.5 h-3.5 object-contain"
                      />
                      <span>Google</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF7ED] border border-[#FF6B00]/20 text-[11px] font-semibold text-[#FF6B00]">
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Chat</span>
                    </span>
                  )}
                </div>

                {/* Texto da avaliação */}
                <p className="relative z-10 text-sm text-neutral-700 leading-relaxed">
                  "{t.text}"
                </p>

                {/* Rodapé: Avatar, Nome e Imóvel */}
                <div className="relative z-10 flex items-center gap-3 pt-4 border-t border-neutral-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FFB800] flex items-center justify-center text-[#111111] font-bold text-sm flex-shrink-0">
                    {t.initial}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-[#111111] text-sm leading-tight truncate">
                      {t.name}
                    </div>
                    <div className="text-xs text-neutral-500 truncate mt-0.5">{t.property}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}
