import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  DollarSign,
  LayoutDashboard,
  MessageCircle,
  ShieldCheck,
  SquareCheckBig,
  Tag,
  TrendingUp,
} from 'lucide-react'
import { SectionContainer } from '../components/layout/SectionContainer'
import { Reveal } from '../components/shared/Reveal'

interface PropertyManagementPageProps {
  onBackHome: () => void
  onOpenIntegrations: () => void
  onOpenPricing: () => void
}

export function PropertyManagementPage({
  onBackHome,
  onOpenIntegrations,
  onOpenPricing,
}: PropertyManagementPageProps) {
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

        {/* Cabeçalho alinhado à esquerda, sem badge */}
        <Reveal className="max-w-3xl text-left mb-14 md:mb-16">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#111111] leading-[1.08] tracking-tight mb-5">
            Gestão de imóveis <span className="text-[#FF6B00]">completa e transparente</span>
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Cuidamos de cada etapa da operação do seu imóvel por temporada — da precificação dinâmica ao atendimento aos hóspedes — para que você tenha máxima rentabilidade sem perder tempo com burocracia.
          </p>
        </Reveal>

        {/* Pilares detalhados com cards visuais */}
        <div className="space-y-12 md:space-y-16 mb-20">
          {/* 1. Precificação inteligente */}
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-neutral-200/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-8 lg:p-10">
              <div className="lg:col-span-7 space-y-4 text-left">
                <div className="w-12 h-12 rounded-2xl border border-[#FF6B00] flex items-center justify-center">
                  <Tag className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111111]">
                  Precificação inteligente
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Nosso algoritmo monitora continuamente a demanda da região, feriados, eventos locais, sazonalidade e tarifas da concorrência. Assim, o valor da diária é ajustado automaticamente todos os dias para evitar vacância na baixa temporada e capturar o máximo de receita nos períodos de pico.
                </p>
                <ul className="space-y-2 pt-1">
                  {[
                    'Ajuste automático diário conforme demanda e sazonalidade',
                    'Monitoramento contínuo da concorrência na sua região',
                    'Equilíbrio ideal entre taxa de ocupação e diária média',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-neutral-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card visual */}
              <div className="lg:col-span-5 bg-[#FAFAFA] rounded-2xl border border-neutral-200/80 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Ajuste dinâmico • Ativo
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFB800]/30 text-[#111111] text-[11px] font-bold">
                    +28% Alta Temporada
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-xl p-3.5 border border-neutral-200/70">
                    <div className="text-[10px] uppercase text-neutral-500 font-semibold">Tarifa Base</div>
                    <div className="text-xl font-bold text-[#111111] mt-0.5">R$ 500</div>
                  </div>
                  <div className="bg-[#FFF7ED] rounded-xl p-3.5 border border-[#FF6B00]/25">
                    <div className="text-[10px] uppercase text-[#FF6B00] font-semibold">Tarifa Otimizada</div>
                    <div className="text-xl font-bold text-[#FF6B00] mt-0.5">R$ 640</div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-neutral-600">Ocupação projetada</span>
                    <span className="text-[#111111]">89%</span>
                  </div>
                  <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
                    <div className="h-full w-[89%] bg-gradient-to-r from-[#FFB800] to-[#FF6B00] rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 2. Repasses rápidos e sem surpresas */}
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-neutral-200/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-8 lg:p-10">
              {/* Card visual */}
              <div className="lg:col-span-5 order-2 lg:order-1 bg-[#FAFAFA] rounded-2xl border border-neutral-200/80 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Extrato de Repasse
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    <Clock className="w-3.5 h-3.5" />
                    Até 5 dias úteis
                  </span>
                </div>
                <div className="bg-white rounded-xl p-4 border border-neutral-200/70 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-neutral-500">Repasse líquido • Novembro</div>
                    <div className="text-2xl font-bold text-[#111111] mt-0.5">R$ 8.420,00</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#FFF7ED] text-[#FF6B00] text-xs font-bold">
                    Transferido
                  </span>
                </div>
                <div className="text-xs text-neutral-500">
                  Sem mensalidade e sem surpresas: cada reserva aparece detalhada no seu extrato.
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2 space-y-4 text-left">
                <div className="w-12 h-12 rounded-2xl border border-[#FF6B00] flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111111]">
                  Repasses rápidos e sem surpresas
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Você acompanha exatamente quanto entrou em cada reserva, qual foi a taxa do canal e o valor líquido a receber. Realizamos o pagamento direto na sua conta em até <strong>5 dias úteis</strong> após o repasse das plataformas, sem burocracia e sem mensalidades fixas.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 3. Divulgação estratégica */}
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-neutral-200/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-8 lg:p-10">
              <div className="lg:col-span-7 space-y-4 text-left">
                <div className="w-12 h-12 rounded-2xl border border-[#FF6B00] flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111111]">
                  Divulgação estratégica multicanal
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Produzimos fotos profissionais, títulos de alta conversão e descrições otimizadas para destacar o seu imóvel nos principais portais de temporada. Seu calendário fica sincronizado em tempo real em todos os canais, eliminando risco de reservas duplicadas.
                </p>
              </div>

              {/* Card visual */}
              <div className="lg:col-span-5 bg-[#FAFAFA] rounded-2xl border border-neutral-200/80 p-5 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Canais sincronizados
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {[
                    { src: '/sobre/airbnb.png', alt: 'Airbnb' },
                    { src: '/sobre/booking.png', alt: 'Booking' },
                    { src: '/sobre/vrbo.png', alt: 'VRBO' },
                    { src: '/sobre/google.png', alt: 'Google' },
                  ].map((ch) => (
                    <div
                      key={ch.alt}
                      className="w-12 h-12 rounded-2xl bg-white border border-neutral-200/80 overflow-hidden flex items-center justify-center shadow-sm"
                    >
                      <img
                        src={ch.src}
                        alt={ch.alt}
                        className={`w-full h-full ${ch.alt === 'Google' ? 'object-contain p-2' : 'object-cover'}`}
                      />
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-2xl bg-[#6E0AD6] text-white font-extrabold text-xs flex items-center justify-center shadow-sm">
                    OLX
                  </div>
                </div>
                <p className="text-xs text-neutral-600">
                  Fotos profissionais + descrições otimizadas + calendário unificado.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 4. Segurança e confiança + 5. Atendimento digital */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Reveal>
              <div className="h-full bg-white rounded-3xl border border-neutral-200/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4 text-left">
                  <div className="w-12 h-12 rounded-2xl border border-[#FF6B00] flex items-center justify-center">
                    <SquareCheckBig className="w-6 h-6 text-[#FF6B00]" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#111111]">Segurança e confiança</h2>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    Priorizamos a proteção do seu patrimônio com verificação de hóspedes, vistorias padronizadas de check-in e check-out, regras claras da casa e tratamento de dados em conformidade com a LGPD.
                  </p>
                </div>

                <div className="bg-[#FAFAFA] rounded-2xl border border-neutral-200/80 p-4 grid grid-cols-2 gap-2.5 text-xs font-semibold text-[#111111]">
                  {['Verificação de hóspedes', 'Vistoria fotográfica', 'Dados criptografados', 'Conformidade LGPD'].map((tag) => (
                    <div key={tag} className="bg-white rounded-xl p-2.5 border border-neutral-100 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#FF6B00] flex-shrink-0" />
                      <span>{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full bg-white rounded-3xl border border-neutral-200/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4 text-left">
                  <div className="w-12 h-12 rounded-2xl border border-[#FF6B00] flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-[#FF6B00]" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#111111]">Atendimento digital</h2>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    Nossa equipe cuida de toda a comunicação com os hóspedes antes, durante e após a estadia. Você não precisa responder mensagens à noite ou lidar com imprevistos operacionais do dia a dia.
                  </p>
                </div>

                {/* Mini preview de chat */}
                <div className="bg-[#FAFAFA] rounded-2xl border border-neutral-200/80 p-4 space-y-2.5 text-xs">
                  <div className="bg-white rounded-xl p-3 border border-neutral-100 text-neutral-700">
                    <span className="font-bold text-[#111111]">Hóspede:</span> Olá! Qual a senha da fechadura para o check-in?
                  </div>
                  <div className="bg-[#FFF7ED] rounded-xl p-3 border border-[#FF6B00]/20 text-[#111111]">
                    <span className="font-bold text-[#FF6B00]">Equipe Ihmóveis:</span> Olá! Acabamos de enviar o código e o guia completo de acesso. Boa estadia!
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* 6. Portal do proprietário */}
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-neutral-200/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-8 lg:p-10">
              <div className="lg:col-span-7 space-y-4 text-left">
                <div className="w-12 h-12 rounded-2xl border border-[#FF6B00] flex items-center justify-center">
                  <LayoutDashboard className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111111]">
                  Portal do proprietário em tempo real
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Acompanhe resultados, reservas confirmadas, sincronização do calendário, histórico de repasses e desempenho por temporada direto pelo painel exclusivo da Ihmóveis. Quer usar o imóvel no fim de semana? Bloqueie as datas em poucos cliques.
                </p>
              </div>

              <div className="lg:col-span-5 bg-[#FAFAFA] rounded-2xl border border-neutral-200/80 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 inline-flex items-center gap-1.5">
                    <CalendarCheck2 className="w-4 h-4 text-[#FF6B00]" />
                    Painel ao vivo
                  </span>
                  <span className="text-xs font-bold text-[#FF6B00]">Sincronizado</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-white rounded-xl p-3 border border-neutral-100">
                    <div className="text-[10px] uppercase text-neutral-500 font-semibold">Reservas mês</div>
                    <div className="text-lg font-bold text-[#111111] mt-0.5">14</div>
                  </div>
                  <div className="bg-white rounded-xl p-3 border border-neutral-100">
                    <div className="text-[10px] uppercase text-neutral-500 font-semibold">Nota média</div>
                    <div className="text-lg font-bold text-[#FF6B00] mt-0.5">4.98 ★</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* CTA Final em Laranja */}
        <Reveal>
          <div className="bg-[#FF6B00] rounded-3xl p-8 sm:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-lg shadow-[#FF6B00]/20">
            <div className="max-w-xl space-y-2 text-left">
              <h2 className="text-2xl sm:text-3xl font-bold">
                Pronto para colocar seu imóvel para render com a Ihmóveis?
              </h2>
              <p className="text-sm text-white/90">
                Simule seus ganhos por plataforma ou consulte nossa tabela transparente de taxas — sem mensalidade.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={onOpenIntegrations}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#FFB800] text-[#111111] h-12 px-6 rounded-full text-sm font-bold transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
                <span>Simular Ganhos</span>
              </button>
              <button
                type="button"
                onClick={onOpenPricing}
                className="inline-flex items-center justify-center bg-[#111111] hover:bg-[#1F1F1F] text-white h-12 px-6 rounded-full text-sm font-bold transition-colors"
              >
                Ver Tabela de Taxas
              </button>
            </div>
          </div>
        </Reveal>
      </SectionContainer>
    </div>
  )
}
