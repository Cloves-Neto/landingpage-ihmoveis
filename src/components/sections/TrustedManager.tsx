import {
  Award,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Flame,
  Handshake,
  Home,
  Percent,
  TrendingUp,
} from 'lucide-react'
import { SectionContainer } from '../layout/SectionContainer'
import { Reveal } from '../shared/Reveal'

const STATS = [
  {
    icon: Building2,
    value: '400+',
    label: 'Imóveis gerenciados',
    highlighted: false,
  },
  {
    icon: Home,
    value: '4.8k+',
    label: 'Reservas concluídas',
    highlighted: true,
  },
  {
    icon: Award,
    value: '05+',
    label: 'Anos de experiência',
    highlighted: false,
  },
  {
    icon: Handshake,
    value: '98%',
    label: 'Clientes satisfeitos',
    highlighted: false,
  },
]

const BOOKINGS = [
  {
    guest: 'Mariana Silva',
    unit: 'Apt 304 • Airbnb',
    dates: '12 – 15 Dez',
    status: 'Check-in hoje',
    statusStyle: 'bg-[#FFB800]/25 text-[#111111]',
  },
  {
    guest: 'Carlos Eduardo',
    unit: 'Studio Vila • Booking',
    dates: '18 – 21 Dez',
    status: 'Confirmado',
    statusStyle: 'bg-[#FF6B00]/15 text-[#FF6B00]',
  },
  {
    guest: 'Fernanda Lima',
    unit: 'Casa Paraty • VRBO',
    dates: '24 – 28 Dez',
    status: 'Pago',
    statusStyle: 'bg-emerald-50 text-emerald-700',
  },
]

export function TrustedManager() {
  return (
    <section className="w-full bg-white py-20 md:py-28 overflow-hidden">
      <SectionContainer>
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Heading + 2x2 Stats Grid */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#111111] leading-[1.12] tracking-tight">
                Um gestor de propriedade{' '}
                <span className="text-[#FF6B00]">que você pode confiar</span>
              </h2>
              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
                Imóveis curados, transparência nos números e suporte dedicado em cada etapa da locação.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {STATS.map(({ icon: Icon, value, label, highlighted }) => (
                <div
                  key={label}
                  className={`rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 transition-all ${
                    highlighted
                      ? 'bg-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/25'
                      : 'bg-[#FAFAFA] text-[#111111] border border-neutral-200/80'
                  }`}
                >
                  <div
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      highlighted
                        ? 'bg-white/15 text-white'
                        : 'bg-white border border-neutral-200/80 text-[#FF6B00]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xl sm:text-2xl font-bold leading-tight">{value}</div>
                    <div
                      className={`text-xs font-medium leading-snug mt-0.5 ${
                        highlighted ? 'text-white/90' : 'text-neutral-500'
                      }`}
                    >
                      {label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Overlapping App Preview Cards + Editorial Tag */}
          <div className="lg:col-span-7 relative">
            {/* Editorial label top-right (desktop) */}
            <div className="hidden xl:flex flex-col items-center text-center absolute top-2 right-0 z-10 w-24">
              <span className="w-8 h-px bg-neutral-300 mb-3" />
              <p className="text-xs italic font-medium text-neutral-500 leading-relaxed">
                Seu imóvel
                <br />
                rendendo
                <br />
                no piloto
                <br />
                automático
              </p>
              <span className="w-8 h-px bg-neutral-300 mt-3" />
            </div>

            <div className="relative flex flex-col gap-5 sm:block sm:min-h-[480px] xl:pr-28">
              {/* App Card 1: Gerenciar Agendamentos (modo claro) */}
              <div className="sm:w-[70%] lg:w-[74%] xl:w-[66%] bg-white text-[#111111] rounded-3xl p-4 sm:p-5 xl:p-6 shadow-xl shadow-black/5 border border-neutral-200/90 relative overflow-hidden">
                <div
                  className="absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br from-[#FF6B00]/12 to-[#FFB800]/15 rounded-full blur-3xl pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#FFF7ED] border border-[#FF6B00]/20 flex items-center justify-center">
                        <CalendarCheck2 className="w-4 h-4 text-[#FF6B00]" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#111111] leading-tight">
                          Gerenciar Agendamentos
                        </div>
                        <div className="text-[11px] text-neutral-500">
                          Sincronizado em tempo real
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#FFB800]/25 text-[11px] font-semibold text-[#111111]">
                      Dezembro
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {BOOKINGS.map((booking) => (
                      <div
                        key={booking.guest}
                        className="bg-[#FAFAFA] border border-neutral-200/70 rounded-xl p-3 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-[#111111] truncate">
                            {booking.guest}
                          </div>
                          <div className="text-[11px] text-neutral-500 flex items-center gap-1.5 mt-0.5">
                            <span>{booking.unit}</span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {booking.dates}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap ${booking.statusStyle}`}
                        >
                          {booking.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* App Card 2: Card de Imóvel (Preço, Sazonalidade, Rentabilidade, Taxa) */}
              <div className="sm:w-[68%] lg:w-[72%] xl:w-[64%] sm:absolute sm:right-0 xl:right-24 sm:bottom-0 bg-white rounded-3xl p-4 sm:p-5 shadow-2xl shadow-black/15 border border-neutral-200/90 z-20">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 bg-[#111111]">
                    <img
                      src="/sobre/backgound.png"
                      alt="Cobertura Jardins"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#111111] truncate">
                        Cobertura Jardins
                      </h3>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFB800]/25 text-[#111111] text-[10px] font-bold whitespace-nowrap">
                        <Flame className="w-3 h-3 text-[#FF6B00]" />
                        Alta temporada
                      </span>
                    </div>
                    <div className="text-xs text-neutral-500 mt-0.5">
                      São Paulo, SP • Gestão Ihmóveis
                    </div>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-2.5 mb-4">
                  <div className="bg-[#FAFAFA] rounded-xl p-3 border border-neutral-100">
                    <div className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                      Preço / Diária
                    </div>
                    <div className="text-base sm:text-lg font-bold text-[#111111] mt-0.5">
                      R$ 680
                    </div>
                  </div>

                  <div className="bg-[#FFF7ED] rounded-xl p-3 border border-[#FF6B00]/15">
                    <div className="text-[10px] uppercase tracking-wider text-[#FF6B00] font-semibold flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      Rentabilidade
                    </div>
                    <div className="text-base sm:text-lg font-bold text-[#111111] mt-0.5">
                      R$ 12.450
                      <span className="text-[11px] font-normal text-neutral-500">/mês</span>
                    </div>
                  </div>

                  <div className="bg-[#FAFAFA] rounded-xl p-3 border border-neutral-100">
                    <div className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                      Sazonalidade
                    </div>
                    <div className="text-sm font-bold text-[#FF6B00] mt-0.5">
                      +24% demanda
                    </div>
                  </div>

                  <div className="bg-[#FAFAFA] rounded-xl p-3 border border-neutral-100">
                    <div className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold flex items-center gap-1">
                      <Percent className="w-3 h-3 text-[#FF6B00]" />
                      Taxa de Ocupação
                    </div>
                    <div className="text-sm font-bold text-[#111111] mt-0.5">89% ocupado</div>
                  </div>
                </div>

                {/* Occupancy progress bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-neutral-500 font-medium inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6B00]" />
                      Performance acima da média da região
                    </span>
                    <span className="font-bold text-[#111111]">89%</span>
                  </div>
                  <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full w-[89%] bg-gradient-to-r from-[#FFB800] to-[#FF6B00] rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </SectionContainer>
    </section>
  )
}
