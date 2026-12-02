import {
  ArrowLeft,
  ArrowRight,
  BellRing,
  Bot,
  CheckCircle2,
  FolderKanban,
  LineChart,
  SearchCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { SectionContainer } from '../components/layout/SectionContainer'
import { Reveal } from '../components/shared/Reveal'

const ROBOT_ALERTS = [
  {
    title: 'Oportunidade de elevar diária (+18%)',
    detail: 'Alta procura detectada para o feriado na sua região.',
    tag: 'Sazonalidade',
  },
  {
    title: 'Sugestão de otimização do anúncio',
    detail: 'Destaque "Home Office & Wi-Fi Fibra" nas 3 primeiras fotos.',
    tag: 'Conversão',
  },
  {
    title: 'Ajuste de categorização recomendado',
    detail: 'Incluir categoria "Ideal para Famílias" aumenta alcance em +22%.',
    tag: 'Categoria',
  },
]

const PILLARS = [
  {
    icon: SearchCheck,
    title: 'Time dedicado à otimização',
    description:
      'Nosso time acompanha seus anúncios de perto, revisando títulos, fotos, descrições e posicionamento para garantir destaque nas buscas dos principais portais.',
  },
  {
    icon: LineChart,
    title: 'Análise ativa de concorrência e preços',
    description:
      'Monitoramos diariamente imóveis semelhantes na sua região para manter sua diária competitiva, aproveitando picos de demanda e evitando perda de reservas.',
  },
  {
    icon: Bot,
    title: 'Robô inteligente de oportunidades',
    description:
      'Nosso robô notifica automaticamente sobre possibilidades de elevar o preço, correções de sazonalidade e melhorias rápidas que aumentam o retorno do imóvel.',
  },
  {
    icon: FolderKanban,
    title: 'Categorização e presença regional',
    description:
      'Classificamos corretamente cada diferencial e comodidade do imóvel para aparecer nos filtros certos, maximizando a ocupação e elevando a presença na região.',
  },
]

interface MarketingPageProps {
  onBackHome: () => void
  onOpenIntegrations: () => void
}

export function MarketingPage({ onBackHome, onOpenIntegrations }: MarketingPageProps) {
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
            Marketing e <span className="text-[#FF6B00]">otimização contínua</span> de anúncios
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Contamos com um time dedicado que trabalha diariamente na otimização dos seus anúncios, analisando ativamente a concorrência e os preços da região — combinado a um robô inteligente que identifica oportunidades em tempo real para maximizar sua ocupação e elevar a presença do seu imóvel.
          </p>
        </Reveal>

        {/* Destaque principal: Time + Robô de Notificações */}
        <Reveal className="mb-14">
          <div className="grid lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-neutral-200/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-8 lg:p-10">
            <div className="lg:col-span-6 space-y-4 text-left">
              <div className="w-12 h-12 rounded-2xl border border-[#FF6B00] flex items-center justify-center">
                <Bot className="w-6 h-6 text-[#FF6B00]" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111111]">
                Inteligência humana + robô de notificações em tempo real
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Enquanto nosso time atua na estratégia de posicionamento e análise ativa da concorrência, nosso robô monitora o mercado 24/7 e envia notificações automáticas sobre oportunidades de elevar o preço, ajustes por sazonalidade, sugestões de otimização do anúncio e categorização.
              </p>
              <ul className="space-y-2.5 pt-1">
                {[
                  'Alertas automáticos de oportunidade para elevar diárias',
                  'Correções rápidas acompanhando a sazonalidade local',
                  'Sugestões práticas de otimização e categorização do anúncio',
                  'Foco total em maximizar ocupação e presença regional',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-neutral-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#FF6B00] flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card visual: Feed de alertas do robô */}
            <div className="lg:col-span-6 bg-[#FAFAFA] rounded-2xl border border-neutral-200/80 p-5 space-y-3.5">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-200/70">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111111]">
                  <BellRing className="w-4 h-4 text-[#FF6B00]" />
                  Alertas do Robô Ihmóveis
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFF7ED] text-[#FF6B00] text-[11px] font-bold">
                  Monitoramento ativo
                </span>
              </div>

              {ROBOT_ALERTS.map((alert) => (
                <div
                  key={alert.title}
                  className="bg-white rounded-xl p-3.5 border border-neutral-200/70 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0 text-left">
                    <div className="text-sm font-bold text-[#111111] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#FF6B00] flex-shrink-0" />
                      <span>{alert.title}</span>
                    </div>
                    <p className="text-xs text-neutral-500 mt-1">{alert.detail}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#FFB800]/25 text-[#111111] text-[10px] font-bold whitespace-nowrap flex-shrink-0">
                    {alert.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Grid dos 4 pilares de marketing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <Reveal key={title}>
              <article className="h-full bg-white rounded-3xl border border-neutral-200/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-7 flex items-start gap-4 sm:gap-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border border-[#FF6B00] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <div className="min-w-0 text-left">
                  <h2 className="text-lg sm:text-xl font-bold text-[#111111] mb-2 leading-snug">
                    {title}
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* CTA final em laranja */}
        <Reveal>
          <div className="bg-[#FF6B00] rounded-3xl p-8 sm:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-lg shadow-[#FF6B00]/20">
            <div className="max-w-xl space-y-2 text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/90">
                <TrendingUp className="w-4 h-4" />
                <span>Eleve a presença do seu imóvel</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold">
                Veja quanto seu imóvel pode render com anúncios otimizados
              </h2>
              <p className="text-sm text-white/90">
                Use nosso simulador com pesquisa de campo para comparar a diária recomendada na sua região.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenIntegrations}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#FFB800] text-[#111111] h-12 px-7 rounded-full text-sm sm:text-base font-bold transition-colors flex-shrink-0"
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
