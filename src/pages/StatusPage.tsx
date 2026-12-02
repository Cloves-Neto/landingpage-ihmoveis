import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Rocket,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { SectionContainer } from '../components/layout/SectionContainer'
import { Reveal } from '../components/shared/Reveal'

const APP_SERVICES = [
  { name: 'Aplicativo Ihmóveis (iOS e Android)', status: 'online' as const, uptime: '99.99%' },
  { name: 'Portal do Proprietário Web', status: 'online' as const, uptime: '99.98%' },
  { name: 'Motor de Precificação & Robô de Alertas', status: 'online' as const, uptime: '99.97%' },
  { name: 'Sistema de Repasses Bancários', status: 'online' as const, uptime: '100%' },
  { name: 'Atendimento Digital & Notificações', status: 'online' as const, uptime: '99.95%' },
]

const INTEGRATION_STATUS = [
  { name: 'Airbnb', logo: '/sobre/airbnb.png', status: 'funcional' as const, note: 'Sincronização em tempo real' },
  { name: 'Booking.com', logo: '/sobre/booking.png', status: 'funcional' as const, note: 'Calendário e tarifas ativos' },
  { name: 'VRBO', logo: '/sobre/vrbo.png', status: 'funcional' as const, note: 'Reservas sincronizadas' },
  { name: 'Google Vacation Rentals', logo: '/sobre/google.png', status: 'funcional' as const, note: 'Preços atualizados' },
  {
    name: 'OLX',
    badgeText: 'OLX',
    status: 'manutencao' as const,
    note: 'Manutenção programada na fila de atualização de fotos',
  },
]

const CHANGELOG = [
  {
    version: 'v2.4.0',
    date: 'Novembro 2026',
    title: 'Robô de sazonalidade e extrato detalhado por canal',
    items: [
      'Alertas automáticos de oportunidade para elevar diárias em feriados e eventos.',
      'Novo extrato financeiro mostrando taxa do canal, valor já taxado e 12% da Ihmóveis.',
      'Melhoria de 35% na velocidade de carregamento do calendário no app.',
    ],
  },
  {
    version: 'v2.3.0',
    date: 'Outubro 2026',
    title: 'Bloqueio instantâneo de datas e painel renovado',
    items: [
      'Bloqueio de datas para uso pessoal sincronizado em menos de 10 segundos.',
      'Novos indicadores de tarifa média e rendimento acumulado no portal.',
      'Ajustes de acessibilidade e notificações push para check-in realizado.',
    ],
  },
  {
    version: 'v2.2.0',
    date: 'Setembro 2026',
    title: 'Integração com Google Vacation Rentals',
    items: [
      'Publicação direta de imóveis no Google Busca e Google Maps.',
      'Checklist fotográfico aprimorado para vistorias de entrada e saída.',
    ],
  },
]

const UPCOMING = [
  {
    version: 'v2.5.0',
    eta: 'Previsto • Dezembro 2026',
    title: 'Relatório anual para Imposto de Renda e fechaduras inteligentes',
    description:
      'Exportação em 1 clique de informes de rendimento anual e geração automática de senhas temporárias para fechaduras digitais.',
  },
  {
    version: 'v2.6.0',
    eta: 'Previsto • 1º Trimestre 2027',
    title: 'Simulador de ROI para melhorias e amenities no imóvel',
    description:
      'Recomendações inteligentes mostrando quanto cada melhoria (ar-condicionado, área gourmet, enxoval) pode elevar sua diária média.',
  },
]

interface StatusPageProps {
  onBackHome: () => void
}

export function StatusPage({ onBackHome }: StatusPageProps) {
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
        <Reveal className="max-w-3xl text-left mb-10">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#111111] leading-[1.08] tracking-tight mb-5">
            Status do app e <span className="text-[#FF6B00]">atualizações</span>
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Acompanhe em tempo real a disponibilidade dos serviços da Ihmóveis, o status das integrações com os portais, o histórico de versões e as próximas novidades previstas.
          </p>
        </Reveal>

        {/* Banner geral de status */}
        <Reveal className="mb-12">
          <div className="bg-white rounded-3xl border border-emerald-200 shadow-[0_8px_24px_-6px_rgba(16,185,129,0.10)] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                <Activity className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-[#111111]">
                  Sistemas principais operacionais
                </div>
                <p className="text-sm text-neutral-500">
                  Uptime dos últimos 90 dias: <strong className="text-[#111111]">99.98%</strong> • Atualizado agora
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Operacional
            </span>
          </div>
        </Reveal>

        {/* Grid: Serviços do App + Integrações */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 mb-14 sm:mb-16">
          {/* Serviços do App */}
          <Reveal className="min-w-0">
            <div className="h-full bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-5 sm:p-7 text-left">
              <h2 className="text-lg sm:text-xl font-bold text-[#111111] mb-4 sm:mb-5">Serviços do App</h2>
              <div className="divide-y divide-neutral-100">
                {APP_SERVICES.map((svc) => (
                  <div key={svc.name} className="py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#111111] leading-snug">{svc.name}</div>
                      <div className="text-xs text-neutral-400 mt-0.5">Uptime {svc.uptime}</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold whitespace-nowrap flex-shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Online
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Status das Integrações */}
          <Reveal delay={0.08} className="min-w-0">
            <div className="h-full bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-5 sm:p-7 text-left">
              <h2 className="text-lg sm:text-xl font-bold text-[#111111] mb-4 sm:mb-5">Status das Integrações</h2>
              <div className="divide-y divide-neutral-100">
                {INTEGRATION_STATUS.map((item) => (
                  <div key={item.name} className="py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-3">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt={item.name}
                          className="w-8 h-8 rounded-lg object-contain border border-neutral-100 bg-white p-0.5 flex-shrink-0"
                        />
                      ) : (
                        <span className="w-8 h-8 rounded-lg bg-[#6E0AD6] text-white text-[10px] font-extrabold flex items-center justify-center flex-shrink-0">
                          {item.badgeText}
                        </span>
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#111111] leading-snug">
                          {item.name}
                        </div>
                        <div className="text-xs text-neutral-500 leading-snug mt-0.5">{item.note}</div>
                      </div>
                    </div>

                    {item.status === 'funcional' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold whitespace-nowrap flex-shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Funcional
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFB800]/25 text-[#111111] text-xs font-bold whitespace-nowrap flex-shrink-0">
                        <Wrench className="w-3.5 h-3.5 text-[#FF6B00]" />
                        Manutenção
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Histórico de Versões (Changelog) */}
        <Reveal className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mb-6 text-left">
            Histórico de <span className="text-[#FF6B00]">atualizações</span>
          </h2>
          <div className="space-y-4">
            {CHANGELOG.map((release) => (
              <article
                key={release.version}
                className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.05)] p-6 sm:p-7 text-left"
              >
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#FF6B00] text-white text-xs font-bold">
                    {release.version}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500">
                    <Clock className="w-3.5 h-3.5" />
                    {release.date}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#111111] mb-3">
                  {release.title}
                </h3>
                <ul className="space-y-2">
                  {release.items.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-sm text-neutral-600">
                      <Sparkles className="w-4 h-4 text-[#FF6B00] flex-shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>

        {/* Próximas Atualizações Previstas */}
        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mb-6 text-left">
            Próximas atualizações <span className="text-[#FF6B00]">previstas</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {UPCOMING.map((item) => (
              <div
                key={item.version}
                className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.05)] p-5 sm:p-7 text-left space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF7ED] border border-[#FF6B00]/25 text-[#FF6B00] text-xs font-bold">
                    <Rocket className="w-3.5 h-3.5" />
                    {item.version}
                  </span>
                  <span className="text-xs font-semibold text-neutral-500">{item.eta}</span>
                </div>
                <h3 className="text-lg font-bold text-[#111111]">{item.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </SectionContainer>
    </div>
  )
}
