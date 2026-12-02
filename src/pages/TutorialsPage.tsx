import { useState } from 'react'
import {
  ArrowLeft,
  BookOpen,
  Clock,
  FileDown,
  MessageCircle,
  Play,
  Video,
} from 'lucide-react'
import { SectionContainer } from '../components/layout/SectionContainer'
import { Reveal } from '../components/shared/Reveal'

interface TutorialPost {
  slug: string
  type: 'video' | 'artigo'
  category: string
  duration: string
  title: string
  summary: string
  description: string
  documents: { name: string; size: string }[]
  articleTitle: string
  articleSections: { heading: string; text: string }[]
  quickFaqs: { q: string; a: string }[]
}

const TUTORIALS: TutorialPost[] = [
  {
    slug: 'como-cadastrar-seu-imovel-na-ihmoveis',
    type: 'video',
    category: 'Primeiros Passos',
    duration: '06:20',
    title: 'Como cadastrar seu imóvel e ativar os anúncios em 5 minutos',
    summary:
      'Passo a passo completo no app da Ihmóveis para cadastrar fotos, comodidades, regras e publicar nos canais.',
    description:
      'Neste tutorial em vídeo você aprende como criar sua conta gratuita na Ihmóveis, preencher as informações essenciais do imóvel, configurar regras da casa e ativar a sincronização automática com Airbnb, Booking, VRBO, Google e OLX.',
    documents: [
      { name: 'Checklist de Cadastro de Imóvel.pdf', size: '420 KB' },
      { name: 'Modelo de Regras da Casa.pdf', size: '280 KB' },
    ],
    articleTitle: 'Guia completo: preparando seu imóvel para a primeira reserva',
    articleSections: [
      {
        heading: '1. Organize as informações essenciais',
        text: 'Antes de publicar, reúna endereço exato, metragem, quantidade de camas, senha do Wi-Fi e lista completa de comodidades. Esses dados alimentam os filtros de busca dos portais.',
      },
      {
        heading: '2. Fotos que convertem mais',
        text: 'Ambientes iluminados, organizados e com enquadramento amplo aumentam significativamente a taxa de cliques. A equipe da Ihmóveis ajuda na curadoria e ordem ideal das fotos.',
      },
      {
        heading: '3. Sincronização sem conflitos',
        text: 'Com o calendário unificado ativo, qualquer reserva confirmada em um canal bloqueia automaticamente a data nos demais, evitando overbooking.',
      },
    ],
    quickFaqs: [
      {
        q: 'Preciso ter anúncio pronto no Airbnb antes?',
        a: 'Não. Nossa equipe cria ou importa seu anúncio existente e padroniza tudo automaticamente.',
      },
      {
        q: 'Quanto tempo leva para o imóvel ficar no ar?',
        a: 'Após enviar fotos e dados básicos, publicamos em até 48 horas úteis.',
      },
    ],
  },
  {
    slug: 'precificacao-dinamica-e-sazonalidade',
    type: 'video',
    category: 'Rentabilidade',
    duration: '08:45',
    title: 'Como funciona a precificação dinâmica e os alertas do robô',
    summary:
      'Entenda como configurar margem mínima, tarifa base e aproveitar picos de sazonalidade na sua região.',
    description:
      'Veja na prática como nosso robô monitora a concorrência, identifica feriados e eventos locais e envia notificações para elevar sua diária no momento certo sem perder ocupação.',
    documents: [
      { name: 'Guia de Sazonalidade por Região.pdf', size: '610 KB' },
      { name: 'Planilha de Margem e Tarifa Base.xlsx', size: '190 KB' },
    ],
    articleTitle: 'Estratégias de precificação para alta e baixa temporada',
    articleSections: [
      {
        heading: 'Defina sua tarifa mínima e base',
        text: 'A tarifa mínima protege seus custos operacionais, enquanto a tarifa base serve de referência para períodos normais de demanda.',
      },
      {
        heading: 'Antecipe feriados e eventos',
        text: 'Nosso robô identifica aumento de buscas na região com semanas de antecedência e sugere ajustes graduais para capturar hóspedes dispostos a pagar mais.',
      },
      {
        heading: 'Acompanhe o rendimento mensal',
        text: 'No painel do proprietário você visualiza mês a mês a evolução da diária média, taxa de ocupação e repasse líquido.',
      },
    ],
    quickFaqs: [
      {
        q: 'O robô pode baixar o preço abaixo do meu mínimo?',
        a: 'Nunca. O ajuste respeita estritamente a tarifa mínima definida por você no painel.',
      },
    ],
  },
  {
    slug: 'entendendo-taxas-e-repasses-em-5-dias',
    type: 'artigo',
    category: 'Financeiro',
    duration: '5 min de leitura',
    title: 'Entendendo o extrato de repasses e o prazo de até 5 dias úteis',
    summary:
      'Saiba como ler cada linha do seu extrato: valor bruto, taxa do canal, 12% da Ihmóveis e repasse líquido.',
    description:
      'Explicamos de forma simples e transparente como funciona o cálculo das taxas de cada plataforma parceira, a incidência da taxa da Ihmóveis sobre o valor já taxado e o cronograma de pagamento direto na sua conta.',
    documents: [
      { name: 'Exemplo de Extrato Mensal Ihmóveis.pdf', size: '350 KB' },
    ],
    articleTitle: 'Transparência financeira: do pagamento do hóspede à sua conta',
    articleSections: [
      {
        heading: 'Zero mensalidade fixa',
        text: 'Você nunca paga nada enquanto o imóvel não tiver reservas. Todas as ferramentas de gestão e o portal do proprietário são gratuitos.',
      },
      {
        heading: 'Taxa sobre o valor já taxado',
        text: 'Primeiro a plataforma de reserva desconta sua comissão. A taxa de 12% da Ihmóveis incide somente sobre o valor restante.',
      },
      {
        heading: 'Repasse em até 5 dias úteis',
        text: 'Assim que a plataforma libera o valor da reserva, a Ihmóveis transfere o repasse líquido para sua conta cadastrada em até 5 dias úteis.',
      },
    ],
    quickFaqs: [
      {
        q: 'Pago alguma taxa se o imóvel ficar sem reservas no mês?',
        a: 'Zero. Não existe mensalidade nem taxa fixa na Ihmóveis.',
      },
    ],
  },
  {
    slug: 'vistoria-e-seguranca-no-checkin',
    type: 'video',
    category: 'Operação',
    duration: '05:15',
    title: 'Vistoria fotográfica e check-in assistido sem dor de cabeça',
    summary:
      'Como padronizamos a entrada e saída de hóspedes para proteger seu patrimônio em todas as estadias.',
    description:
      'Conheça o fluxo de atendimento digital da Ihmóveis: envio do guia de acesso ao hóspede, conferência de itens do imóvel e registro fotográfico de vistoria.',
    documents: [
      { name: 'Checklist de Vistoria Entrada e Saída.pdf', size: '480 KB' },
    ],
    articleTitle: 'Boas práticas para manter seu imóvel sempre nota 5 estrelas',
    articleSections: [
      {
        heading: 'Guia digital de boas-vindas',
        text: 'Instruções claras de estacionamento, fechadura eletrônica e Wi-Fi reduzem dúvidas e encantam o hóspede logo na chegada.',
      },
      {
        heading: 'Vistoria padronizada',
        text: 'Registrar o estado do imóvel antes e depois de cada reserva garante segurança e agilidade caso seja necessário acionar a garantia da plataforma.',
      },
    ],
    quickFaqs: [
      {
        q: 'Recebo o relatório da vistoria no app?',
        a: 'Sim, todas as fotos e observações ficam disponíveis no histórico da reserva.',
      },
    ],
  },
]

interface TutorialsPageProps {
  onBackHome: () => void
  onOpenSupport: () => void
}

export function TutorialsPage({ onBackHome, onOpenSupport }: TutorialsPageProps) {
  const [filter, setFilter] = useState<'all' | 'video' | 'artigo'>('all')
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const [downloadedDoc, setDownloadedDoc] = useState<string | null>(null)

  const selectedPost = TUTORIALS.find((t) => t.slug === selectedSlug) ?? null

  const filteredPosts =
    filter === 'all' ? TUTORIALS : TUTORIALS.filter((item) => item.type === filter)

  // Página interna do tutorial selecionado
  if (selectedPost) {
    return (
      <div className="bg-white min-h-screen pt-28 md:pt-32 pb-20">
        <SectionContainer>
          <button
            type="button"
            onClick={() => {
              setSelectedSlug(null)
              setDownloadedDoc(null)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-[#FF6B00] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para todos os tutoriais</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Esquerda: Vídeo + Título + Descrição + Documentos para baixar + Botão de contato */}
            <div className="lg:col-span-7 min-w-0 space-y-5 sm:space-y-6 text-left">
              {/* Player de Vídeo */}
              <div className="relative rounded-3xl overflow-hidden aspect-video bg-[#111111] shadow-xl">
                <img
                  src="/sobre/backgound.png"
                  alt={selectedPost.title}
                  className="w-full h-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#FF6B00] text-white flex items-center justify-center shadow-lg mb-3">
                    <Play className="w-7 h-7 fill-white ml-0.5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FFB800]">
                    {selectedPost.category} • {selectedPost.duration}
                  </span>
                </div>
              </div>

              {/* Título e descrição abaixo do vídeo */}
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111111] leading-tight mb-3">
                  {selectedPost.title}
                </h1>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {selectedPost.description}
                </p>
              </div>

              {/* Documentos para baixar */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.05)] p-6 space-y-4">
                <h2 className="text-base font-bold text-[#111111]">Documentos para baixar</h2>
                <div className="space-y-2.5">
                  {selectedPost.documents.map((doc) => (
                    <button
                      key={doc.name}
                      type="button"
                      onClick={() => setDownloadedDoc(doc.name)}
                      className="w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-neutral-200/80 hover:border-[#FF6B00]/40 hover:bg-[#FFF7ED] transition-colors text-left"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl border border-[#FF6B00] flex items-center justify-center flex-shrink-0">
                          <FileDown className="w-5 h-5 text-[#FF6B00]" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#111111] truncate">
                            {doc.name}
                          </div>
                          <div className="text-xs text-neutral-500">{doc.size}</div>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#FF6B00] whitespace-nowrap">
                        {downloadedDoc === doc.name ? 'Baixado ✓' : 'Baixar'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Botão de contato */}
              <div className="bg-[#FF6B00] rounded-3xl p-5 sm:p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="font-bold text-base sm:text-lg leading-snug">
                    Ficou com alguma dúvida neste tutorial?
                  </div>
                  <p className="text-xs sm:text-sm text-white/90 mt-1">
                    Fale com nosso time de atendimento para receber ajuda personalizada.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenSupport}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FFB800] text-[#111111] h-11 px-6 rounded-full text-sm font-bold transition-colors flex-shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Falar com Atendimento</span>
                </button>
              </div>
            </div>

            {/* Direita: Artigo completo + Dúvidas rápidas */}
            <aside className="lg:col-span-5 min-w-0 space-y-5 sm:space-y-6">
              <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-5 sm:p-6 md:p-8 text-left space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                  <BookOpen className="w-4 h-4" />
                  <span>Artigo explicativo</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#111111] leading-snug break-words">
                  {selectedPost.articleTitle}
                </h2>
                <div className="space-y-4 sm:space-y-5">
                  {selectedPost.articleSections.map((sec) => (
                    <div key={sec.heading} className="space-y-1.5">
                      <h3 className="text-sm sm:text-base font-bold text-[#111111]">{sec.heading}</h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">{sec.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dúvidas rápidas sobre esta funcionalidade */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.05)] p-5 sm:p-6 text-left space-y-4">
                <h3 className="text-base font-bold text-[#111111]">Dúvidas frequentes deste guia</h3>
                <div className="space-y-3">
                  {selectedPost.quickFaqs.map((faq) => (
                    <div key={faq.q} className="bg-[#FAFAFA] rounded-2xl p-4 border border-neutral-100">
                      <div className="text-sm font-bold text-[#111111] mb-1">{faq.q}</div>
                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {/* Conteúdos relacionados */}
          <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-neutral-100 text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111111] mb-6">
              Conteúdos <span className="text-[#FF6B00]">relacionados</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {TUTORIALS.filter((item) => item.slug !== selectedPost.slug).map((rel) => (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => {
                    setSelectedSlug(rel.slug)
                    setDownloadedDoc(null)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className="text-left bg-white rounded-2xl border border-neutral-200/80 shadow-sm hover:shadow-md hover:border-[#FF6B00]/40 transition-all p-5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
                      {rel.category} • {rel.duration}
                    </span>
                    <h3 className="text-base font-bold text-[#111111] mt-1 leading-snug">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-neutral-500 mt-1.5 line-clamp-2">{rel.summary}</p>
                  </div>
                  <span className="text-xs font-bold text-[#FF6B00]">Ver conteúdo →</span>
                </button>
              ))}
            </div>
          </div>
        </SectionContainer>
      </div>
    )
  }

  // Início do canal de tutoriais
  return (
    <div className="bg-white min-h-screen pt-28 md:pt-32 pb-20">
      <SectionContainer>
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
            Tutoriais em vídeo e <span className="text-[#FF6B00]">artigos práticos</span>
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Nosso canal de conteúdo com vídeos passo a passo, materiais para download e guias completos para você extrair o máximo da gestão Ihmóveis.
          </p>
        </Reveal>

        {/* Filtros */}
        <div className="flex flex-wrap gap-2 mb-10">
          {[
            { id: 'all' as const, label: 'Todos os conteúdos' },
            { id: 'video' as const, label: 'Tutoriais em Vídeo' },
            { id: 'artigo' as const, label: 'Artigos' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                filter === tab.id
                  ? 'bg-[#FF6B00] text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grade de postagens do canal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => (
            <Reveal key={post.slug}>
              <button
                type="button"
                onClick={() => {
                  setSelectedSlug(post.slug)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="w-full h-full text-left bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] hover:shadow-[0_14px_30px_-8px_rgba(0,0,0,0.10)] transition-all overflow-hidden flex flex-col group"
              >
                {/* Thumbnail */}
                <div className="relative h-52 w-full bg-[#111111] overflow-hidden">
                  <img
                    src="/sobre/backgound.png"
                    alt={post.title}
                    className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#111111] text-xs font-bold">
                    {post.type === 'video' ? (
                      <Video className="w-3.5 h-3.5 text-[#FF6B00]" />
                    ) : (
                      <BookOpen className="w-3.5 h-3.5 text-[#FF6B00]" />
                    )}
                    <span>{post.category}</span>
                  </div>

                  {post.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-[#FF6B00] text-white flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-white ml-0.5" />
                      </span>
                    </div>
                  )}

                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 text-white text-[11px] font-semibold">
                    <Clock className="w-3 h-3" />
                    {post.duration}
                  </span>
                </div>

                {/* Conteúdo do card */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-[#111111] group-hover:text-[#FF6B00] transition-colors leading-snug mb-2">
                      {post.title}
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed">{post.summary}</p>
                  </div>

                  <div className="text-xs font-bold text-[#FF6B00]">
                    Abrir tutorial e materiais →
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </SectionContainer>
    </div>
  )
}
