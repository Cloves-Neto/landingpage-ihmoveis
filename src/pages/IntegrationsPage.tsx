import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Info,
  MapPin,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import { SectionContainer } from '../components/layout/SectionContainer'
import { Reveal } from '../components/shared/Reveal'

interface IntegrationChannel {
  id: string
  name: string
  logo?: string
  badgeText?: string
  badgeBg?: string
  platformFeePct: number
  feeNote: string
  listingItems: string[]
  descriptionAndRules: string
}

const IHMOVEIS_FEE_PCT = 12

const INTEGRATIONS: IntegrationChannel[] = [
  {
    id: 'airbnb',
    name: 'Airbnb',
    logo: '/sobre/airbnb.png',
    platformFeePct: 15,
    feeNote: '15% de taxa de serviço (modelo simplificado anfitrião)',
    listingItems: [
      'Fotos profissionais em alta resolução e ordem estratégica',
      'Título otimizado para busca e conversão',
      'Calendário sincronizado em tempo real (sem overbooking)',
      'Precificação dinâmica diária e lista completa de comodidades',
    ],
    descriptionAndRules:
      'Descrição persuasiva focada na experiência do hóspede, regras da casa claras (silêncio, visitas, pets), check-in autônomo ou assistido e política de cancelamento flexível/moderada.',
  },
  {
    id: 'booking',
    name: 'Booking.com',
    logo: '/sobre/booking.png',
    platformFeePct: 15,
    feeNote: '15% de comissão média por reserva confirmada',
    listingItems: [
      'Galeria categorizada por ambiente + mapa exato',
      'Tarifas por ocupação e planos reembolsáveis/não reembolsáveis',
      'Sincronização instantânea de disponibilidade e bloqueios',
      'Destaque em filtros de comodidades e avaliações verificadas',
    ],
    descriptionAndRules:
      'Descrição técnica detalhada com metragens, distâncias de pontos turísticos, regras de check-in/out, caução de segurança e políticas de cancelamento configuradas para reduzir no-shows.',
  },
  {
    id: 'vrbo',
    name: 'VRBO',
    logo: '/sobre/vrbo.png',
    platformFeePct: 12,
    feeNote: '12% de taxa média sobre reservas de temporada',
    listingItems: [
      'Destaque para famílias e grupos em estadias mais longas',
      'Fotos profissionais de áreas sociais, lazer e dormitórios',
      'Calendário e tarifas sincronizados com as demais plataformas',
      'Configuração de descontos semanais e mensais',
    ],
    descriptionAndRules:
      'Descrição voltada para conforto familiar e infraestrutura completa, contrato de locação por temporada integrado, regras de convivência e idade mínima do responsável.',
  },
  {
    id: 'google',
    name: 'Google Vacation Rentals',
    logo: '/sobre/google.png',
    platformFeePct: 10,
    feeNote: '10% de taxa média de distribuição e processamento',
    listingItems: [
      'Presença direta no Google Busca e Google Maps',
      'Exibição de preço atualizado em tempo real por data',
      'Link direto para reserva com fotos e avaliações consolidadas',
      'Sincronização automática de disponibilidade',
    ],
    descriptionAndRules:
      'Ficha padronizada com endereço verificado, resumo objetivo das comodidades, políticas transparentes de diária, taxas adicionais e horários de entrada e saída.',
  },
  {
    id: 'olx',
    name: 'OLX',
    badgeText: 'OLX',
    badgeBg: 'bg-[#6E0AD6] text-white',
    platformFeePct: 0,
    feeNote: '0% de comissão por reserva (gestão de anúncios e leads inclusa)',
    listingItems: [
      'Anúncio otimizado para busca regional e temporada',
      'Fotos profissionais com destaque para diferenciais do imóvel',
      'Atendimento rápido de leads pela equipe digital Ihmóveis',
      'Qualificação prévia do interessado antes do fechamento',
    ],
    descriptionAndRules:
      'Descrição direta com valores de referência por período, regras de reserva antecipada, exigência de documentação para segurança e contrato digital de temporada.',
  },
]

const REGIONS = [
  { id: 'sp-capital', label: 'São Paulo (Capital)', baseRate: 340, demandNote: 'Alta demanda corporativa e eventos' },
  { id: 'litoral-paraty', label: 'Litoral Norte / Paraty', baseRate: 520, demandNote: 'Forte procura em feriados e verão' },
  { id: 'florianopolis', label: 'Florianópolis (SC)', baseRate: 480, demandNote: 'Pico intenso no verão e turismo internacional' },
  { id: 'gramado', label: 'Gramado (RS)', baseRate: 450, demandNote: 'Alta procura no inverno e Natal Luz' },
  { id: 'campos-jordao', label: 'Campos do Jordão (SP)', baseRate: 430, demandNote: 'Excelente ocupação em outono/inverno' },
  { id: 'interior-sp', label: 'Interior de SP', baseRate: 310, demandNote: 'Demanda constante em fins de semana' },
]

const PROPERTY_TYPES = [
  { id: 'studio', label: 'Studio / Flat', multiplier: 0.85 },
  { id: 'apto', label: 'Apartamento', multiplier: 1.0 },
  { id: 'casa', label: 'Casa / Cobertura', multiplier: 1.35 },
  { id: 'chale', label: 'Chalé', multiplier: 1.2 },
]

const SEASONS = [
  { id: 'baixa', label: 'Baixa Temporada', multiplier: 0.85, tag: '-15% mercado' },
  { id: 'media', label: 'Média Temporada', multiplier: 1.0, tag: 'Preço médio' },
  { id: 'alta', label: 'Alta Temporada', multiplier: 1.28, tag: '+28% demanda' },
]

const AMENITIES = [
  { id: 'piscina', label: 'Piscina', bonus: 85 },
  { id: 'wifi', label: 'Wi-Fi Fibra & Home Office', bonus: 25 },
  { id: 'ar', label: 'Ar-condicionado', bonus: 40 },
  { id: 'vista', label: 'Vista Mar / Montanha', bonus: 95 },
  { id: 'churrasqueira', label: 'Área Gourmet / Churrasqueira', bonus: 55 },
  { id: 'garagem', label: 'Vaga de Garagem', bonus: 30 },
  { id: 'pet', label: 'Pet Friendly', bonus: 20 },
]

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 2,
  })
}

interface IntegrationsPageProps {
  onBackHome: () => void
}

export function IntegrationsPage({ onBackHome }: IntegrationsPageProps) {
  const [regionId, setRegionId] = useState(REGIONS[0].id)
  const [propertyTypeId, setPropertyTypeId] = useState(PROPERTY_TYPES[1].id)
  const [seasonId, setSeasonId] = useState(SEASONS[2].id)
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(['wifi', 'ar', 'garagem'])
  const [desiredDailyRate, setDesiredDailyRate] = useState(500)
  const [nightsPerMonth, setNightsPerMonth] = useState(16)
  const [rateMode, setRateMode] = useState<'recommended' | 'desired'>('recommended')

  const toggleAmenity = (id: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const region = REGIONS.find((r) => r.id === regionId) ?? REGIONS[0]
  const propertyType = PROPERTY_TYPES.find((p) => p.id === propertyTypeId) ?? PROPERTY_TYPES[1]
  const season = SEASONS.find((s) => s.id === seasonId) ?? SEASONS[1]

  const recommendedDailyRate = useMemo(() => {
    const amenitiesBonus = selectedAmenities.reduce((sum, id) => {
      const found = AMENITIES.find((a) => a.id === id)
      return sum + (found ? found.bonus : 0)
    }, 0)

    const raw = (region.baseRate * propertyType.multiplier + amenitiesBonus) * season.multiplier
    return Math.round(raw / 5) * 5
  }, [region, propertyType, season, selectedAmenities])

  const activeDailyRate = rateMode === 'recommended' ? recommendedDailyRate : desiredDailyRate
  const rateDiff = recommendedDailyRate - desiredDailyRate
  const rateDiffPct = desiredDailyRate > 0 ? Math.round((rateDiff / desiredDailyRate) * 100) : 0

  const simulations = useMemo(() => {
    const grossMonthly = activeDailyRate * nightsPerMonth
    return INTEGRATIONS.map((channel) => {
      const platformFee = grossMonthly * (channel.platformFeePct / 100)
      const afterPlatformTax = grossMonthly - platformFee
      const ihmoveisFee = afterPlatformTax * (IHMOVEIS_FEE_PCT / 100)
      const ownerNet = afterPlatformTax - ihmoveisFee

      return {
        channel,
        grossMonthly,
        platformFee,
        afterPlatformTax,
        ihmoveisFee,
        ownerNet,
      }
    })
  }, [activeDailyRate, nightsPerMonth])

  return (
    <div className="bg-white min-h-screen pt-28 md:pt-32 pb-20">
      <SectionContainer>
        {/* Voltar */}
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-[#FF6B00] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para a página inicial</span>
        </button>

        {/* Cabeçalho da página */}
        <Reveal className="max-w-3xl text-left mb-12 md:mb-14">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#111111] leading-[1.08] tracking-tight mb-5">
            Integrações e <span className="text-[#FF6B00]">transparência total</span> nas taxas
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Seu imóvel anunciado simultaneamente na <strong>OLX, Airbnb, Booking, Google e VRBO</strong>. Veja exatamente o que vai para cada anúncio, as regras, a taxa de cada plataforma e como a taxa de <strong className="text-[#FF6B00]">{IHMOVEIS_FEE_PCT}% da Ihmóveis</strong> é aplicada sobre o valor final já taxado.
          </p>
        </Reveal>

        {/* Regra de transparência da taxa Ihmóveis (bg laranja) */}
        <Reveal className="mb-12">
          <div className="bg-[#FF6B00] text-white rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative overflow-hidden shadow-lg shadow-[#FF6B00]/20">
            <div
              className="absolute -top-16 -right-16 w-56 h-56 bg-[#FFB800]/30 rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-2xl space-y-2 text-left">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/90">
                <Info className="w-4 h-4" />
                <span>Como funciona a taxa da Ihmóveis</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Taxa fixa de {IHMOVEIS_FEE_PCT}% aplicada apenas sobre o valor final já taxado pela plataforma
              </h2>
              <p className="text-sm text-white/90 leading-relaxed">
                Primeiro é descontada a taxa da plataforma onde a reserva aconteceu. A comissão da Ihmóveis incide somente sobre o valor restante — sem cobranças ocultas.
              </p>
            </div>
            <div className="relative z-10 bg-white text-[#111111] rounded-2xl px-5 py-4 text-left flex-shrink-0 shadow-md">
              <div className="text-[11px] uppercase tracking-wider text-neutral-500 font-semibold">
                Fórmula transparente
              </div>
              <div className="text-sm sm:text-base font-bold text-[#111111] mt-1">
                (Valor Bruto − Taxa Canal) × <span className="text-[#FF6B00]">88%</span>
              </div>
              <div className="text-xs text-neutral-500 mt-0.5">= Repasse líquido ao proprietário</div>
            </div>
          </div>
        </Reveal>

        {/* Cards das 5 Integrações */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-20">
          {INTEGRATIONS.map((item) => (
            <Reveal key={item.id}>
              <article className="h-full bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  {/* Topo: Logo + Taxas */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      {item.logo ? (
                        <div className="w-12 h-12 rounded-2xl border border-neutral-200/80 bg-white overflow-hidden flex items-center justify-center shadow-sm flex-shrink-0">
                          <img
                            src={item.logo}
                            alt={item.name}
                            className={`w-full h-full ${
                              item.id === 'google' ? 'object-contain p-2' : 'object-cover'
                            }`}
                          />
                        </div>
                      ) : (
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-sm shadow-sm flex-shrink-0 ${item.badgeBg}`}
                        >
                          {item.badgeText}
                        </div>
                      )}
                      <div>
                        <h3 className="text-xl font-bold text-[#111111] leading-tight">
                          {item.name}
                        </h3>
                        <p className="text-xs text-neutral-500 mt-0.5">{item.feeNote}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-neutral-100 text-[#111111] text-xs font-bold">
                        Canal: {item.platformFeePct}%
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#FFF7ED] border border-[#FF6B00]/25 text-[#FF6B00] text-xs font-bold">
                        Ihmóveis: {IHMOVEIS_FEE_PCT}%
                      </span>
                    </div>
                  </div>

                  {/* O que vai para o anúncio */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-2.5">
                      O que vai para o anúncio
                    </h4>
                    <ul className="space-y-2">
                      {item.listingItems.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-neutral-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#FF6B00] flex-shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Descrição e regras */}
                  <div className="bg-[#FAFAFA] rounded-2xl p-4 border border-neutral-100">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                      Descrição e Regras
                    </h4>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {item.descriptionAndRules}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Simulador de Custos e Rentabilidade */}
        <section id="simulador" className="scroll-mt-24">
          <Reveal className="text-left max-w-3xl mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#111111] mb-4 leading-[1.12] tracking-tight">
              Simule quanto seu imóvel pode <span className="text-[#FF6B00]">render</span>
            </h2>
            <p className="text-base sm:text-lg text-neutral-600">
              Escolha a região, temporada, comodidades e compare o valor que você deseja cobrar com a recomendação da nossa pesquisa de campo.
            </p>
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Painel de Configuração (Esquerda) */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-7 space-y-6">
              {/* Região */}
              <div>
                <label
                  htmlFor="sim-region"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111111] mb-2"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
                  <span>Região / Destino</span>
                </label>
                <select
                  id="sim-region"
                  value={regionId}
                  onChange={(e) => setRegionId(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-neutral-200 bg-white text-sm font-semibold text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                >
                  {REGIONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-neutral-500 mt-1.5">{region.demandNote}</p>
              </div>

              {/* Tipo de imóvel */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-2">
                  Tipo de imóvel
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {PROPERTY_TYPES.map((type) => {
                    const active = type.id === propertyTypeId
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setPropertyTypeId(type.id)}
                        className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                          active
                            ? 'bg-[#111111] text-white border-[#111111]'
                            : 'bg-white text-neutral-700 border-neutral-200 hover:border-[#FF6B00]/50'
                        }`}
                      >
                        {type.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Sazonalidade */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-2">
                  Sazonalidade
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {SEASONS.map((s) => {
                    const active = s.id === seasonId
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSeasonId(s.id)}
                        className={`px-2.5 py-2.5 rounded-xl text-center border transition-colors ${
                          active
                            ? 'bg-[#FF6B00] text-white border-[#FF6B00]'
                            : 'bg-white text-neutral-700 border-neutral-200 hover:border-[#FF6B00]/50'
                        }`}
                      >
                        <div className="text-xs font-bold leading-tight">{s.label.split(' ')[0]}</div>
                        <div
                          className={`text-[10px] mt-0.5 ${
                            active ? 'text-white/90' : 'text-neutral-500'
                          }`}
                        >
                          {s.tag}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Comodidades (Amenities) */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-2">
                  Comodidades do imóvel (Amenities)
                </div>
                <div className="flex flex-wrap gap-2">
                  {AMENITIES.map((amenity) => {
                    const selected = selectedAmenities.includes(amenity.id)
                    return (
                      <button
                        key={amenity.id}
                        type="button"
                        onClick={() => toggleAmenity(amenity.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                          selected
                            ? 'bg-[#FFF7ED] border-[#FF6B00] text-[#FF6B00]'
                            : 'bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300'
                        }`}
                      >
                        {selected && <Check className="w-3 h-3" />}
                        <span>{amenity.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Diária desejada pelo proprietário */}
              <div className="space-y-2 pt-2 border-t border-neutral-100">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="sim-desired-rate"
                    className="text-xs font-bold uppercase tracking-wider text-[#111111]"
                  >
                    Diária que você deseja cobrar
                  </label>
                  <span className="text-base font-bold text-[#FF6B00]">
                    {formatCurrency(desiredDailyRate)}
                  </span>
                </div>
                <input
                  id="sim-desired-rate"
                  type="range"
                  min={150}
                  max={1800}
                  step={10}
                  value={desiredDailyRate}
                  onChange={(e) => setDesiredDailyRate(Number(e.target.value))}
                  className="w-full accent-[#FF6B00]"
                />
              </div>

              {/* Noites estimadas no mês */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="sim-nights"
                    className="text-xs font-bold uppercase tracking-wider text-[#111111]"
                  >
                    Noites ocupadas / mês
                  </label>
                  <span className="text-base font-bold text-[#111111]">
                    {nightsPerMonth} noites
                  </span>
                </div>
                <input
                  id="sim-nights"
                  type="range"
                  min={5}
                  max={28}
                  step={1}
                  value={nightsPerMonth}
                  onChange={(e) => setNightsPerMonth(Number(e.target.value))}
                  className="w-full accent-[#111111]"
                />
              </div>
            </div>

            {/* Painel de Resultados (Direita) */}
            <div className="lg:col-span-7 space-y-5">
              {/* Card Comparativo: Desejado vs Recomendado (Pesquisa de Campo) */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6">
                <div className="grid sm:grid-cols-2 gap-4 mb-5">
                  <div className="rounded-2xl p-4 bg-[#FAFAFA] border border-neutral-200/70">
                    <div className="text-xs font-semibold text-neutral-500">
                      Valor que você deseja cobrar
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-[#111111] mt-1">
                      {formatCurrency(desiredDailyRate)}
                      <span className="text-xs font-medium text-neutral-500"> / noite</span>
                    </div>
                  </div>

                  <div className="rounded-2xl p-4 bg-[#FFF7ED] border border-[#FF6B00]/30">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#FF6B00]">
                        Recomendação Ihmóveis (Pesquisa de Campo)
                      </span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-[#111111] mt-1">
                      {formatCurrency(recommendedDailyRate)}
                      <span className="text-xs font-medium text-neutral-500"> / noite</span>
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold">
                      {rateDiff >= 0 ? (
                        <>
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">
                            Recomendamos +{rateDiffPct}% ({formatCurrency(Math.abs(rateDiff))}) acima do pedido
                          </span>
                        </>
                      ) : (
                        <>
                          <TrendingDown className="w-3.5 h-3.5 text-[#FF6B00]" />
                          <span className="text-[#FF6B00]">
                            Recomendamos {rateDiffPct}% ({formatCurrency(Math.abs(rateDiff))}) para maximizar ocupação
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Seletor de base de cálculo */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-neutral-100">
                  <span className="text-xs font-semibold text-neutral-600">
                    Simular taxas e repasse usando:
                  </span>
                  <div className="inline-flex rounded-full bg-neutral-100 p-1">
                    <button
                      type="button"
                      onClick={() => setRateMode('recommended')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                        rateMode === 'recommended'
                          ? 'bg-[#FF6B00] text-white'
                          : 'text-neutral-600 hover:text-[#111111]'
                      }`}
                    >
                      Diária Recomendada ({formatCurrency(recommendedDailyRate)})
                    </button>
                    <button
                      type="button"
                      onClick={() => setRateMode('desired')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                        rateMode === 'desired'
                          ? 'bg-[#111111] text-white'
                          : 'text-neutral-600 hover:text-[#111111]'
                      }`}
                    >
                      Sua Diária ({formatCurrency(desiredDailyRate)})
                    </button>
                  </div>
                </div>
              </div>

              {/* Tabela / Cards de Simulação por Plataforma */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <div>
                    <h3 className="text-lg font-bold text-[#111111]">
                      Detalhamento mensal por plataforma
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Base: {nightsPerMonth} noites × {formatCurrency(activeDailyRate)} ={' '}
                      <strong className="text-[#111111]">
                        {formatCurrency(activeDailyRate * nightsPerMonth)} bruto
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {simulations.map(({ channel, platformFee, afterPlatformTax, ihmoveisFee, ownerNet }) => (
                    <div
                      key={channel.id}
                      className="rounded-2xl border border-neutral-200/80 p-4 hover:border-[#FF6B00]/40 transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2.5">
                          {channel.logo ? (
                            <img
                              src={channel.logo}
                              alt={channel.name}
                              className="w-7 h-7 rounded-lg object-contain border border-neutral-100 bg-white p-0.5"
                            />
                          ) : (
                            <span className="w-7 h-7 rounded-lg bg-[#6E0AD6] text-white text-[10px] font-extrabold flex items-center justify-center">
                              OLX
                            </span>
                          )}
                          <span className="font-bold text-sm text-[#111111]">{channel.name}</span>
                        </div>

                        <div className="text-right">
                          <div className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                            Você recebe líquido
                          </div>
                          <div className="text-lg font-bold text-[#FF6B00]">
                            {formatCurrency(ownerNet)}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-neutral-100 text-xs">
                        <div>
                          <div className="text-[10px] text-neutral-500">
                            Taxa {channel.name} ({channel.platformFeePct}%)
                          </div>
                          <div className="font-semibold text-[#111111] mt-0.5">
                            − {formatCurrency(platformFee)}
                          </div>
                        </div>

                        <div>
                          <div className="text-[10px] text-neutral-500">Valor já taxado</div>
                          <div className="font-semibold text-[#111111] mt-0.5">
                            {formatCurrency(afterPlatformTax)}
                          </div>
                        </div>

                        <div>
                          <div className="text-[10px] text-neutral-500">
                            Taxa Ihmóveis ({IHMOVEIS_FEE_PCT}%)
                          </div>
                          <div className="font-semibold text-[#111111] mt-0.5">
                            − {formatCurrency(ihmoveisFee)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionContainer>
    </div>
  )
}
