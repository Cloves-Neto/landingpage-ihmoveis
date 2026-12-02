import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react'
import { SectionContainer } from '../components/layout/SectionContainer'
import { Reveal } from '../components/shared/Reveal'

const FEE_TABLE = [
  {
    channel: 'Airbnb',
    logo: '/sobre/airbnb.png',
    platformFee: '15%',
    ihmoveisFee: '12% sobre valor já taxado',
    payout: 'Até 5 dias úteis',
    monthly: 'R$ 0',
  },
  {
    channel: 'Booking.com',
    logo: '/sobre/booking.png',
    platformFee: '15%',
    ihmoveisFee: '12% sobre valor já taxado',
    payout: 'Até 5 dias úteis',
    monthly: 'R$ 0',
  },
  {
    channel: 'VRBO',
    logo: '/sobre/vrbo.png',
    platformFee: '12%',
    ihmoveisFee: '12% sobre valor já taxado',
    payout: 'Até 5 dias úteis',
    monthly: 'R$ 0',
  },
  {
    channel: 'Google Vacation Rentals',
    logo: '/sobre/google.png',
    platformFee: '10%',
    ihmoveisFee: '12% sobre valor já taxado',
    payout: 'Até 5 dias úteis',
    monthly: 'R$ 0',
  },
  {
    channel: 'OLX',
    badgeText: 'OLX',
    platformFee: '0%',
    ihmoveisFee: '12% sobre valor final',
    payout: 'Até 5 dias úteis',
    monthly: 'R$ 0',
  },
]

const STEPS = [
  {
    step: '01',
    title: 'Acesse e cadastre grátis',
    description: 'Sem mensalidade, sem fidelidade e sem cartão de crédito para começar.',
  },
  {
    step: '02',
    title: 'Publicação multicanal',
    description: 'Cuidamos das fotos, descrição, precificação e publicação nos principais portais.',
  },
  {
    step: '03',
    title: 'Agendamento confirmado',
    description: 'Você só paga a taxa de gestão quando uma reserva é efetivamente realizada.',
  },
  {
    step: '04',
    title: 'Repasse em até 5 dias úteis',
    description: 'Receba direto na sua conta em até 5 dias úteis após o repasse da plataforma.',
  },
]

interface PricingPageProps {
  onBackHome: () => void
  onOpenIntegrations: () => void
}

export function PricingPage({ onBackHome, onOpenIntegrations }: PricingPageProps) {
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

        {/* Cabeçalho */}
        <Reveal className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF7ED] border border-[#FF6B00]/20 text-xs font-bold text-[#FF6B00] uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Zero mensalidade • Sem planos pagos</span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#111111] leading-[1.08] tracking-tight mb-5">
            Preços e <span className="text-[#FF6B00]">tabela de taxas</span> transparentes
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Na Ihmóveis não existe plano pago nem mensalidade. Você acessa o app, cadastra seu imóvel e usa gratuitamente. <strong>Fez agendamento, você paga a taxa sobre o valor já taxado pela plataforma e recebe seu repasse em até 5 dias úteis depois.</strong>
          </p>
        </Reveal>

        {/* 3 Destaques principais */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-14">
          <Reveal>
            <div className="h-full bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl border border-[#FF6B00] flex items-center justify-center flex-shrink-0">
                <Wallet className="w-6 h-6 text-[#FF6B00]" />
              </div>
              <div>
                <div className="text-2xl font-bold text-[#111111]">R$ 0/mês</div>
                <p className="text-sm text-neutral-600 mt-1">
                  Cadastro, acesso ao app e painel do proprietário 100% gratuitos.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl border border-[#FF6B00] flex items-center justify-center flex-shrink-0">
                <CalendarCheck2 className="w-6 h-6 text-[#FF6B00]" />
              </div>
              <div>
                <div className="text-2xl font-bold text-[#111111]">12% por reserva</div>
                <p className="text-sm text-neutral-600 mt-1">
                  Cobrado apenas quando há agendamento, sobre o valor já taxado pelo canal.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="h-full bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl border border-[#FF6B00] flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-[#FF6B00]" />
              </div>
              <div>
                <div className="text-2xl font-bold text-[#111111]">Até 5 dias úteis</div>
                <p className="text-sm text-neutral-600 mt-1">
                  Repasse rápido e transparente direto na sua conta após o canal liberar.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Tabela de Taxas */}
        <Reveal className="mb-16">
          <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#111111]">
                  Tabela de taxas por plataforma
                </h2>
                <p className="text-sm text-neutral-500 mt-1">
                  Sem custos fixos, sem letras miúdas — você só paga quando aluga.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF7ED] border border-[#FF6B00]/25 text-xs font-bold text-[#FF6B00] w-fit">
                <ShieldCheck className="w-4 h-4" />
                <span>Sem taxa de adesão</span>
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-100 bg-[#FAFAFA] text-[11px] uppercase tracking-wider text-neutral-500 font-bold">
                    <th className="py-4 px-6">Plataforma</th>
                    <th className="py-4 px-6">Mensalidade</th>
                    <th className="py-4 px-6">Taxa do Canal</th>
                    <th className="py-4 px-6">Taxa Ihmóveis</th>
                    <th className="py-4 px-6">Prazo de Repasse</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-sm">
                  {FEE_TABLE.map((row) => (
                    <tr key={row.channel} className="hover:bg-[#FFFBF7] transition-colors">
                      <td className="py-4 px-6 font-bold text-[#111111]">
                        <div className="flex items-center gap-3">
                          {row.logo ? (
                            <img
                              src={row.logo}
                              alt={row.channel}
                              className="w-8 h-8 rounded-lg object-contain border border-neutral-100 bg-white p-0.5"
                            />
                          ) : (
                            <span className="w-8 h-8 rounded-lg bg-[#6E0AD6] text-white text-[10px] font-extrabold flex items-center justify-center">
                              {row.badgeText}
                            </span>
                          )}
                          <span>{row.channel}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                          {row.monthly}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-semibold text-[#111111]">
                        {row.platformFee}
                      </td>
                      <td className="py-4 px-6 font-semibold text-[#FF6B00]">
                        {row.ihmoveisFee}
                      </td>
                      <td className="py-4 px-6 text-neutral-600 font-medium">
                        {row.payout}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* Como funciona na prática */}
        <Reveal className="mb-16">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111111]">
              Como funciona o <span className="text-[#FF6B00]">repasse</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.05)] p-6 space-y-3"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FFF7ED] text-[#FF6B00] font-bold text-sm">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-[#111111]">{item.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* CTA para o Simulador */}
        <Reveal>
          <div className="bg-[#111111] rounded-3xl p-8 sm:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative overflow-hidden">
            <div
              className="absolute -top-16 -right-16 w-56 h-56 bg-[#FF6B00]/25 rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-xl space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FFB800]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Quer ver na prática?</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold">
                Simule seus ganhos líquidos por plataforma agora mesmo
              </h2>
              <p className="text-sm text-white/75">
                Escolha a região, comodidades e temporada para ver o valor recomendado e quanto você recebe líquido em cada canal.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenIntegrations}
              className="relative z-10 inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#E05A00] text-white h-12 px-7 rounded-full text-sm sm:text-base font-semibold shadow-lg transition-colors flex-shrink-0"
            >
              <ArrowRight className="w-4 h-4" />
              <span>Abrir Simulador</span>
            </button>
          </div>
        </Reveal>
      </SectionContainer>
    </div>
  )
}
