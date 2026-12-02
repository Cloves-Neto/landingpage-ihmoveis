import { ArrowUpRight, Check, Heart, Star, TrendingUp } from 'lucide-react'
import { SectionContainer } from '../layout/SectionContainer'
import { Reveal } from '../shared/Reveal'

const CHART_BARS = [
  { height: '42%', label: 'R$ 4.200', month: 'Jan', selected: false },
  { height: '58%', label: 'R$ 5.800', month: 'Fev', selected: false },
  { height: '48%', label: 'R$ 4.800', month: 'Mar', selected: false },
  { height: '62%', label: 'R$ 6.200', month: 'Abr', selected: false },
  { height: '50%', label: 'R$ 5.000', month: 'Mai', selected: false },
  { height: '72%', label: 'R$ 7.200', month: 'Jun', selected: false },
  { height: '78%', label: 'R$ 7.800', month: 'Jul', selected: false },
  { height: '56%', label: 'R$ 5.600', month: 'Ago', selected: false },
  { height: '64%', label: 'R$ 6.400', month: 'Set', selected: false },
  { height: '74%', label: 'R$ 7.400', month: 'Out', selected: false },
  { height: '94%', label: 'R$ 9.450', month: 'Nov', selected: true },
  { height: '86%', label: 'R$ 8.600', month: 'Dez', selected: false },
]

const CALENDAR_DAYS = Array.from({ length: 28 }, (_, i) => i + 1)

export function WhyIHMoveis() {
  return (
    <section id="why" className="w-full bg-white py-20 md:py-28 scroll-mt-20 md:scroll-mt-24">
      <SectionContainer className="space-y-20 md:space-y-28">
        {/* Heading */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#111111] mb-4 leading-[1.12] tracking-tight">
            Por que escolher a <span className="text-[#FF6B00]">Ihmóveis</span>?
          </h2>
          <p className="text-base sm:text-lg text-neutral-600">
            Tecnologia avançada e toque humano para maximizar seus resultados.
          </p>
        </Reveal>

        {/* Linha 1: Precificação dinâmica */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Card de Rendimento (gráfico atrás + float card de resumo por cima à esquerda) */}
          <div className="order-2 lg:order-1 w-full max-w-xl mx-auto lg:max-w-none">
            <div className="relative flex flex-col gap-4 sm:gap-0">
              {/* Card do gráfico (alinhado levemente à direita no desktop/tablet) */}
              <div className="sm:w-[90%] sm:ml-auto bg-white rounded-3xl shadow-xl shadow-black/5 border border-neutral-200/80 p-5 sm:p-6 sm:pb-14 relative overflow-hidden">
                <div
                  className="absolute top-0 right-0 w-36 h-36 bg-[#FF6B00]/10 rounded-full blur-3xl pointer-events-none"
                  aria-hidden="true"
                />
                <div className="mb-5 flex justify-between items-end relative z-10">
                  <div>
                    <div className="text-sm text-neutral-500 mb-1">Rendimento do proprietário</div>
                    <div className="text-2xl sm:text-3xl font-bold text-[#111111]">R$ 34.182</div>
                  </div>
                  <div className="text-[#111111] text-xs sm:text-sm font-semibold flex items-center gap-1 bg-[#FFB800]/30 px-3 py-1 rounded-full">
                    <TrendingUp className="w-4 h-4 text-[#FF6B00]" />
                    <span>+12%</span>
                  </div>
                </div>

                {/* Gráfico de barras (12 meses com linhas pretas e Novembro em laranja) */}
                <div className="relative h-40 sm:h-44 pt-4">
                  {/* Linhas horizontais sutis em preto */}
                  <div className="absolute inset-x-0 top-4 bottom-6 flex flex-col justify-between pointer-events-none" aria-hidden="true">
                    <div className="border-b border-[#111111]/10 w-full" />
                    <div className="border-b border-[#111111]/10 w-full" />
                    <div className="border-b border-[#111111]/10 w-full" />
                    <div className="border-b border-[#111111]/25 w-full" />
                  </div>

                  <div className="relative z-10 h-full flex items-end justify-between gap-1 sm:gap-1.5 px-0.5">
                    {CHART_BARS.map((bar) => (
                      <div key={bar.month} className="w-full h-full flex flex-col items-center justify-end gap-1.5">
                        <div
                          className={`w-full rounded-t-md relative group transition-colors ${
                            bar.selected
                              ? 'bg-[#FF6B00] shadow-sm shadow-[#FF6B00]/30'
                              : 'bg-[#111111]/80 hover:bg-[#111111]'
                          }`}
                          style={{ height: bar.height }}
                        >
                          <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#111111] text-white text-[10px] font-semibold py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md z-20">
                            {bar.label}
                          </span>
                        </div>
                        <span
                          className={`text-[9px] sm:text-[10px] leading-none ${
                            bar.selected ? 'font-bold text-[#FF6B00]' : 'font-medium text-neutral-500'
                          }`}
                        >
                          {bar.month}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Float card de resumo em pilha por cima à esquerda (oculto no mobile) */}
              <div className="hidden sm:block sm:w-[84%] sm:-mt-10 sm:mr-auto relative z-20 bg-white rounded-3xl shadow-2xl shadow-black/15 border border-neutral-200/90 p-4 sm:p-5">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#111111]/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B00]" />
                    <span className="text-xs font-bold text-[#111111] uppercase tracking-wider">
                      Resumo • Novembro
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFB800]/30 text-[#111111] text-[10px] font-bold">
                    Alta Temporada
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2 text-left">
                  <div className="rounded-xl p-2.5 bg-[#FAFAFA] border border-[#111111]/10">
                    <div className="text-[9px] uppercase tracking-wider text-neutral-500 font-semibold">
                      Mais alugado
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#111111] mt-0.5">
                      #IH-304
                    </div>
                  </div>

                  <div className="rounded-xl p-2.5 bg-[#FAFAFA] border border-[#111111]/10">
                    <div className="text-[9px] uppercase tracking-wider text-neutral-500 font-semibold">
                      Repasse
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#111111] mt-0.5">
                      R$ 8.420
                    </div>
                  </div>

                  <div className="rounded-xl p-2.5 bg-[#FAFAFA] border border-[#111111]/10">
                    <div className="text-[9px] uppercase tracking-wider text-neutral-500 font-semibold">
                      Variação
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#111111] mt-0.5">
                      R$ 370–750
                    </div>
                  </div>

                  <div className="rounded-xl p-2.5 bg-[#FFF7ED] border border-[#FF6B00]/25">
                    <div className="text-[9px] uppercase tracking-wider text-[#FF6B00] font-semibold">
                      Aumento
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#FF6B00] mt-0.5">
                      +24,5%
                    </div>
                  </div>

                  <div className="rounded-xl p-2.5 bg-[#FAFAFA] border border-[#111111]/10">
                    <div className="text-[9px] uppercase tracking-wider text-neutral-500 font-semibold">
                      Preço base
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#111111] mt-0.5">
                      R$ 500
                    </div>
                  </div>

                  <div className="rounded-xl p-2.5 bg-[#FFF7ED] border border-[#FF6B00]/25">
                    <div className="text-[9px] uppercase tracking-wider text-[#FF6B00] font-semibold">
                      Preço atual
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#FF6B00] mt-0.5">
                      R$ 680
                    </div>
                  </div>

                  <div className="rounded-xl p-2.5 bg-[#FAFAFA] border border-[#111111]/10">
                    <div className="text-[9px] uppercase tracking-wider text-neutral-500 font-semibold">
                      Temporada
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#111111] mt-0.5">
                      Alta
                    </div>
                  </div>

                  <div className="rounded-xl p-2.5 bg-[#FAFAFA] border border-[#111111]/10">
                    <div className="text-[9px] uppercase tracking-wider text-neutral-500 font-semibold">
                      Taxa Ihmóveis
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#111111] mt-0.5">
                      12%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Texto */}
          <div className="order-1 lg:order-2 flex flex-col gap-4 sm:gap-5">
            <span className="text-[#FF6B00] font-bold tracking-widest uppercase text-xs sm:text-sm">
              INTELIGÊNCIA E DADOS
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111111] leading-tight">
              Precificação dinâmica
            </h3>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
              Nossa tecnologia de <strong className="text-[#111111]">precificação</strong> ajusta o preço do seu imóvel com base em demanda, sazonalidade e região, para garantir o melhor retorno para o seu imóvel.
            </p>
            <ul className="space-y-3 pt-1">
              {[
                'Análise de concorrência em tempo real',
                'Ajustes automáticos de tarifas',
                'Maximização da taxa de ocupação',
              ].map((bullet) => (
                <li key={bullet} className="flex items-center gap-3 text-neutral-700 font-medium text-sm sm:text-base">
                  <span className="w-6 h-6 rounded-full bg-[#FFB800]/30 text-[#111111] flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3] text-[#FF6B00]" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Linha 2: Anúncios e fotos profissionais */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Texto (primeiro no mobile e à esquerda no desktop) */}
          <div className="order-1 flex flex-col gap-4 sm:gap-5">
            <span className="text-[#FF6B00] font-bold tracking-widest uppercase text-xs sm:text-sm">
              MAIS VISIBILIDADE
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111111] leading-tight">
              Anúncios e fotos profissionais
            </h3>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
              Nós cuidamos das fotos de alta qualidade e da descrição otimizada do seu imóvel, garantindo que ele se destaque nas principais plataformas como{' '}
              <strong className="text-[#111111]">Airbnb, Booking, VRBO e Google</strong>.
            </p>
          </div>

          {/* Cards de Anúncio em pilha/leque (1 card no mobile, 2 em leque no desktop/tablet) */}
          <div className="order-2 w-full max-w-xl mx-auto lg:max-w-none">
            <div className="relative flex flex-col gap-5 sm:block sm:min-h-[430px] py-2">
              {/* Card de trás (leque esquerda — oculto no mobile) */}
              <div className="hidden sm:flex sm:w-[76%] rounded-3xl overflow-hidden shadow-xl shadow-black/10 border border-neutral-200/80 bg-white sm:-rotate-3 relative flex-col">
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <img
                    src="/sobre/backgound.png"
                    alt="Studio Vila Madalena - Ihmóveis"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent" />

                  {/* Top-right actions */}
                  <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
                    <span className="w-9 h-9 rounded-full bg-white/90 text-[#111111] flex items-center justify-center shadow-sm">
                      <Heart className="w-4 h-4" />
                    </span>
                    <span className="w-9 h-9 rounded-full bg-[#FF6B00] text-white flex items-center justify-center shadow-sm">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Floating pills */}
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#FFB800] text-[11px] font-bold text-[#111111] shadow-sm">
                      • Temporada
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#111111] inline-flex items-center gap-1 shadow-sm">
                      <Star className="w-3 h-3 fill-[#FF6B00] text-[#FF6B00]" />
                      4.92
                    </span>
                  </div>
                </div>

                {/* Bottom info */}
                <div className="p-4 space-y-2.5 bg-white">
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-base sm:text-lg font-bold text-[#111111] leading-tight truncate">
                        Studio Vila Madalena
                      </div>
                      <div className="text-[11px] text-neutral-500 truncate">
                        Vila Madalena, São Paulo - SP
                      </div>
                    </div>
                    <div className="text-base sm:text-lg font-bold text-[#FF6B00] whitespace-nowrap">
                      R$ 420
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {['48 m²', '1 Quarto', '1 Banheiro', '1 Vaga'].map((spec) => (
                      <span
                        key={spec}
                        className="px-2.5 py-1 rounded-full bg-[#FFF7ED] border border-[#FF6B00]/15 text-[10px] font-semibold text-[#111111]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card da frente (leque direita sobreposto) */}
              <div className="sm:w-[76%] sm:absolute sm:right-0 sm:bottom-0 rounded-3xl overflow-hidden shadow-2xl shadow-black/15 border border-neutral-200/90 bg-white sm:rotate-2 z-20 flex flex-col">
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <img
                    src="/sobre/backgound.png"
                    alt="Casa em Paraty - Ihmóveis"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent" />

                  {/* Top-right actions */}
                  <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
                    <span className="w-9 h-9 rounded-full bg-white/90 text-[#111111] flex items-center justify-center shadow-sm">
                      <Heart className="w-4 h-4" />
                    </span>
                    <span className="w-9 h-9 rounded-full bg-[#FF6B00] text-white flex items-center justify-center shadow-sm">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Floating pills */}
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#FFB800] text-[11px] font-bold text-[#111111] shadow-sm">
                      • Temporada
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#111111] inline-flex items-center gap-1 shadow-sm">
                      <Star className="w-3 h-3 fill-[#FF6B00] text-[#FF6B00]" />
                      4.98
                    </span>
                  </div>
                </div>

                {/* Bottom info */}
                <div className="p-4 space-y-2.5 bg-white">
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-base sm:text-lg font-bold text-[#111111] leading-tight truncate">
                        Casa em Paraty
                      </div>
                      <div className="text-[11px] text-neutral-500 truncate">
                        Centro Histórico, Paraty - RJ
                      </div>
                    </div>
                    <div className="text-base sm:text-lg font-bold text-[#FF6B00] whitespace-nowrap">
                      R$ 789
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {['120 m²', '3 Quartos', '3 Banheiros', '1 Vaga'].map((spec) => (
                      <span
                        key={spec}
                        className="px-2.5 py-1 rounded-full bg-[#FFF7ED] border border-[#FF6B00]/15 text-[10px] font-semibold text-[#111111]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Linha 3: Controle total e transparência */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Card Calendário de Ocupação */}
          <div className="order-2 lg:order-1 w-full max-w-lg mx-auto lg:max-w-none">
            <div className="bg-white rounded-3xl shadow-xl shadow-black/5 border border-neutral-200/80 p-5 sm:p-7 relative overflow-hidden">
              <div
                className="absolute top-0 right-0 w-36 h-36 bg-[#FFB800]/15 rounded-full blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between mb-5 relative z-10">
                <div className="font-bold text-[#111111] text-base sm:text-lg">Calendário de Ocupação</div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FFB800]/30 text-[#111111]">
                  87% ocupado
                </span>
              </div>

              {/* Grade de dias */}
              <div className="grid grid-cols-7 gap-1.5 mb-5 text-center text-xs">
                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
                  <div key={i} className="font-semibold text-neutral-400 pb-1">
                    {d}
                  </div>
                ))}
                {CALENDAR_DAYS.map((day) => {
                  const isBooking1 = day >= 4 && day <= 7
                  const isBooking2 = day >= 16 && day <= 19
                  return (
                    <div
                      key={day}
                      className={`h-8 rounded-lg flex items-center justify-center font-medium ${
                        isBooking1
                          ? 'bg-[#111111] text-white font-semibold'
                          : isBooking2
                            ? 'bg-[#FFB800]/35 text-[#111111] font-semibold'
                            : 'bg-neutral-100/70 text-neutral-600'
                      }`}
                    >
                      {day}
                    </div>
                  )
                })}
              </div>

              {/* Reservas destacadas */}
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111111] text-white text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#FF6B00]" />
                  JD — R$ 1.250
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFB800]/30 text-[#111111] text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#FF6B00]" />
                  AS — R$ 890
                </span>
              </div>

              {/* Rodapé em 2 métricas */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-100">
                <div>
                  <div className="text-[11px] uppercase tracking-wide text-neutral-500">
                    TARIFA MÉDIA
                  </div>
                  <div className="font-bold text-[#111111] text-base sm:text-lg">R$ 574,80</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wide text-neutral-500">
                    RENDIMENTO
                  </div>
                  <div className="font-bold text-[#FF6B00] text-base sm:text-lg">R$ 6.785,00</div>
                </div>
              </div>
            </div>
          </div>

          {/* Texto */}
          <div className="order-1 lg:order-2 flex flex-col gap-4 sm:gap-5">
            <span className="text-[#FF6B00] font-bold tracking-widest uppercase text-xs sm:text-sm">
              TRANSPARÊNCIA
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111111] leading-tight">
              Controle total e transparência
            </h3>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
              Acesse relatórios em tempo real sobre a ocupação, a rentabilidade e o desempenho do seu imóvel através do nosso{' '}
              <strong className="text-[#111111]">painel exclusivo</strong>.
            </p>
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}
