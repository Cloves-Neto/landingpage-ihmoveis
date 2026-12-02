import { useMemo, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ChevronDown,
  MessageSquare,
  PlusCircle,
  Search,
  Send,
  ThumbsUp,
} from 'lucide-react'
import { SectionContainer } from '../components/layout/SectionContainer'
import { Reveal } from '../components/shared/Reveal'

interface FaqItem {
  question: string
  answer: string
  category: string
}

interface ForumReply {
  id: string
  author: string
  role: 'Equipe Ihmóveis' | 'Proprietário'
  date: string
  text: string
}

interface ForumThread {
  id: string
  author: string
  category: string
  date: string
  title: string
  body: string
  helpful: number
  replies: ForumReply[]
}

const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Taxas e Repasses',
    question: 'Existe alguma mensalidade ou plano pago para usar a Ihmóveis?',
    answer:
      'Não. O app da Ihmóveis é gratuito para acessar, cadastrar seu imóvel e usar. Você só paga a taxa de gestão de 12% quando houver agendamento confirmado, aplicada sobre o valor final já taxado pela plataforma.',
  },
  {
    category: 'Taxas e Repasses',
    question: 'Em quanto tempo recebo o repasse das minhas reservas?',
    answer:
      'Realizamos o repasse direto na sua conta bancária em até 5 dias úteis após o repasse liberado pela plataforma de reserva, com extrato detalhado no painel do proprietário.',
  },
  {
    category: 'Anúncios e Canais',
    question: 'Em quais plataformas meu imóvel será anunciado?',
    answer:
      'Seu imóvel é distribuído e sincronizado em tempo real nos principais canais: Airbnb, Booking.com, VRBO, Google Vacation Rentals e OLX, evitando conflitos de calendário.',
  },
  {
    category: 'Calendário',
    question: 'Posso bloquear datas para usar o meu próprio imóvel?',
    answer:
      'Sim! Pelo aplicativo ou portal do proprietário, você pode bloquear qualquer data disponível para uso pessoal em poucos cliques e o bloqueio é sincronizado automaticamente em todos os canais.',
  },
  {
    category: 'Segurança e LGPD',
    question: 'Meus dados ficam protegidos? Posso solicitar a exclusão?',
    answer:
      'Sim. Todos os dados são salvos de forma criptografada e tratados conforme a LGPD. Você pode consultar, solicitar cópia ou pedir a exclusão definitiva dos seus dados a qualquer momento.',
  },
]

const INITIAL_THREADS: ForumThread[] = [
  {
    id: 't1',
    author: 'Marcos Oliveira',
    category: 'Sazonalidade',
    date: 'Há 2 dias',
    title: 'Como o robô ajusta o preço em feriados prolongados?',
    body: 'Tenho um apartamento no litoral e queria saber se preciso aprovar manualmente quando o robô sugere subir a diária em feriados.',
    helpful: 14,
    replies: [
      {
        id: 'r1',
        author: 'Equipe Ihmóveis',
        role: 'Equipe Ihmóveis',
        date: 'Há 2 dias',
        text: 'Olá Marcos! O robô monitora a procura da região e envia a notificação no app. Se você ativar o modo automático, ele ajusta dentro da sua margem mínima e máxima; se preferir, pode aprovar com 1 clique.',
      },
    ],
  },
  {
    id: 't2',
    author: 'Juliana Costa',
    category: 'Anúncios',
    date: 'Há 5 dias',
    title: 'Vocês também atualizam as fotos quando faço reforma no imóvel?',
    body: 'Vou instalar ar-condicionado e renovar a área gourmet no próximo mês. Como faço para atualizar o anúncio em todos os portais?',
    helpful: 9,
    replies: [
      {
        id: 'r2',
        author: 'Equipe Ihmóveis',
        role: 'Equipe Ihmóveis',
        date: 'Há 4 dias',
        text: 'Sim, Juliana! Basta avisar nosso time pelo atendimento digital. Atualizamos as fotos, comodidades e categorização em todos os canais simultaneamente para elevar o valor da sua diária.',
      },
    ],
  },
  {
    id: 't3',
    author: 'Roberto Mendes',
    category: 'Repasses',
    date: 'Há 1 semana',
    title: 'Consigo ver separadamente a taxa do Airbnb e a taxa da Ihmóveis?',
    body: 'Gosto de acompanhar na ponta do lápis quanto cada plataforma cobrou em cada reserva.',
    helpful: 18,
    replies: [
      {
        id: 'r3',
        author: 'Equipe Ihmóveis',
        role: 'Equipe Ihmóveis',
        date: 'Há 6 dias',
        text: 'Com certeza! No Portal do Proprietário, cada reserva exibe o valor bruto, a taxa do canal, o valor já taxado, os 12% da Ihmóveis e o valor líquido depositado na sua conta.',
      },
    ],
  },
]

interface HelpCenterPageProps {
  onBackHome: () => void
}

export function HelpCenterPage({ onBackHome }: HelpCenterPageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0)
  const [threads, setThreads] = useState<ForumThread[]>(INITIAL_THREADS)
  const [showNewQuestion, setShowNewQuestion] = useState(false)
  const [newAuthor, setNewAuthor] = useState('')
  const [newCategory, setNewCategory] = useState('Geral')
  const [newTitle, setNewTitle] = useState('')
  const [newBody, setNewBody] = useState('')
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({})

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredFaqs = useMemo(() => {
    if (!normalizedQuery) return FAQ_ITEMS
    return FAQ_ITEMS.filter(
      (item) =>
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery)
    )
  }, [normalizedQuery])

  const filteredThreads = useMemo(() => {
    if (!normalizedQuery) return threads
    return threads.filter(
      (t) =>
        t.title.toLowerCase().includes(normalizedQuery) ||
        t.body.toLowerCase().includes(normalizedQuery) ||
        t.category.toLowerCase().includes(normalizedQuery)
    )
  }, [threads, normalizedQuery])

  const handleCreateThread = (e: FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim() || !newBody.trim()) return
    const created: ForumThread = {
      id: `t-${Date.now()}`,
      author: newAuthor.trim() || 'Proprietário',
      category: newCategory,
      date: 'Agora mesmo',
      title: newTitle.trim(),
      body: newBody.trim(),
      helpful: 1,
      replies: [],
    }
    setThreads((prev) => [created, ...prev])
    setNewAuthor('')
    setNewTitle('')
    setNewBody('')
    setShowNewQuestion(false)
  }

  const handleAddReply = (threadId: string) => {
    const text = (replyDrafts[threadId] || '').trim()
    if (!text) return
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              replies: [
                ...t.replies,
                {
                  id: `r-${Date.now()}`,
                  author: 'Você',
                  role: 'Proprietário',
                  date: 'Agora mesmo',
                  text,
                },
              ],
            }
          : t
      )
    )
    setReplyDrafts((prev) => ({ ...prev, [threadId]: '' }))
  }

  const handleUpvote = (threadId: string) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, helpful: t.helpful + 1 } : t))
    )
  }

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
            Central de ajuda e <span className="text-[#FF6B00]">fórum de dúvidas</span>
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed mb-6">
            Encontre respostas rápidas nas perguntas frequentes ou publique sua dúvida no fórum para conversar com nossa equipe e outros proprietários.
          </p>

          {/* Barra de busca */}
          <div className="relative max-w-xl">
            <Search className="w-5 h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por repasse, taxas, calendário, anúncios..."
              className="w-full h-12 pl-12 pr-4 rounded-full border border-neutral-200 bg-white text-sm text-[#111111] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
            />
          </div>
        </Reveal>

        {/* Seção 1: FAQ */}
        <Reveal className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mb-6 text-left">
            Perguntas <span className="text-[#FF6B00]">frequentes</span>
          </h2>

          <div className="space-y-3">
            {filteredFaqs.map((item, idx) => {
              const isOpen = openFaqIdx === idx
              return (
                <div
                  key={item.question}
                  className="bg-white rounded-2xl border border-neutral-200/80 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.05)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
                        {item.category}
                      </span>
                      <div className="text-base sm:text-lg font-bold text-[#111111] mt-0.5">
                        {item.question}
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-neutral-500 flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FF6B00]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-0 text-sm sm:text-base text-neutral-600 leading-relaxed border-t border-neutral-100">
                      <p className="pt-4">{item.answer}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Reveal>

        {/* Seção 2: Fórum de Perguntas e Respostas */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111111]">
                Fórum de <span className="text-[#FF6B00]">perguntas e respostas</span>
              </h2>
              <p className="text-sm text-neutral-500 mt-1">
                Tire dúvidas com a equipe Ihmóveis e acompanhe respostas da comunidade.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowNewQuestion((v) => !v)}
              className="inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#E05A00] text-white h-11 px-6 rounded-full text-sm font-semibold shadow-sm transition-colors w-fit"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Fazer uma pergunta</span>
            </button>
          </div>

          {/* Formulário para nova pergunta no fórum */}
          {showNewQuestion && (
            <form
              onSubmit={handleCreateThread}
              className="bg-white rounded-3xl border border-[#FF6B00]/30 shadow-md p-6 mb-6 space-y-4 text-left"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="Seu nome"
                  className="h-11 px-4 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                />
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="h-11 px-4 rounded-xl border border-neutral-200 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                >
                  <option value="Geral">Geral</option>
                  <option value="Repasses">Repasses</option>
                  <option value="Anúncios">Anúncios</option>
                  <option value="Sazonalidade">Sazonalidade</option>
                  <option value="Calendário">Calendário</option>
                </select>
              </div>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Título da sua dúvida"
                className="w-full h-11 px-4 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
              />
              <textarea
                rows={3}
                required
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                placeholder="Descreva sua pergunta com detalhes..."
                className="w-full p-4 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00] resize-none"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewQuestion(false)}
                  className="px-5 h-10 rounded-full text-sm font-semibold text-neutral-600 hover:bg-neutral-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 h-10 rounded-full bg-[#FF6B00] hover:bg-[#E05A00] text-white text-sm font-semibold"
                >
                  Publicar dúvida
                </button>
              </div>
            </form>
          )}

          {/* Lista de tópicos do fórum */}
          <div className="space-y-4">
            {filteredThreads.map((thread) => (
              <article
                key={thread.id}
                className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.05)] p-6 text-left space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FFB800] text-[#111111] font-bold text-xs flex items-center justify-center">
                      {thread.author.charAt(0).toUpperCase()}
                    </div>
                    <div className="text-xs">
                      <span className="font-bold text-[#111111]">{thread.author}</span>
                      <span className="text-neutral-400"> • {thread.date}</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#FFF7ED] text-[#FF6B00] text-xs font-bold">
                    {thread.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#111111] mb-1.5">{thread.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{thread.body}</p>
                </div>

                {/* Ações do tópico */}
                <div className="flex items-center gap-4 text-xs font-semibold text-neutral-500">
                  <button
                    type="button"
                    onClick={() => handleUpvote(thread.id)}
                    className="inline-flex items-center gap-1.5 hover:text-[#FF6B00] transition-colors"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Útil ({thread.helpful})</span>
                  </button>
                  <span className="inline-flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{thread.replies.length} resposta(s)</span>
                  </span>
                </div>

                {/* Respostas */}
                {thread.replies.length > 0 && (
                  <div className="space-y-2.5 pt-3 border-t border-neutral-100">
                    {thread.replies.map((reply) => (
                      <div
                        key={reply.id}
                        className={`rounded-2xl p-4 text-sm ${
                          reply.role === 'Equipe Ihmóveis'
                            ? 'bg-[#FFF7ED] border border-[#FF6B00]/20'
                            : 'bg-[#FAFAFA] border border-neutral-100'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-xs text-[#111111]">{reply.author}</span>
                          {reply.role === 'Equipe Ihmóveis' && (
                            <span className="px-2 py-0.5 rounded-full bg-[#FF6B00] text-white text-[10px] font-bold">
                              Oficial
                            </span>
                          )}
                          <span className="text-[11px] text-neutral-400">{reply.date}</span>
                        </div>
                        <p className="text-neutral-700 leading-relaxed">{reply.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Responder tópico */}
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="text"
                    value={replyDrafts[thread.id] || ''}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({ ...prev, [thread.id]: e.target.value }))
                    }
                    placeholder="Escreva uma resposta para esta dúvida..."
                    className="flex-1 h-10 px-4 rounded-full border border-neutral-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddReply(thread.id)}
                    className="h-10 px-4 rounded-full bg-[#111111] hover:bg-[#FF6B00] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Responder</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </SectionContainer>
    </div>
  )
}
