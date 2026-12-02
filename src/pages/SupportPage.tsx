import { useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Headphones,
  Instagram,
  KeyRound,
  MessageCircle,
  Send,
} from 'lucide-react'
import { SectionContainer } from '../components/layout/SectionContainer'
import { Reveal } from '../components/shared/Reveal'

const SUPPORT_PILLARS = [
  {
    icon: Clock,
    title: 'Suporte 7 dias por semana',
    description:
      'Nossa equipe acompanha todas as mensagens de hóspedes em tempo real nos portais de reserva, garantindo respostas rápidas e avaliações 5 estrelas.',
  },
  {
    icon: KeyRound,
    title: 'Check-in assistido e guia digital',
    description:
      'Enviamos instruções claras de chegada, acesso, Wi-Fi e regras da casa antes do check-in, reduzindo dúvidas e garantindo uma experiência impecável.',
  },
  {
    icon: Headphones,
    title: 'Zero sobrecarga administrativa',
    description:
      'Você não precisa lidar com mensagens fora de hora ou imprevistos da operação. Cuidamos da comunicação completa e mantemos você atualizado no painel.',
  },
]

interface SupportPageProps {
  onBackHome: () => void
}

export function SupportPage({ onBackHome }: SupportPageProps) {
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('Quero cadastrar meu imóvel')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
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
        <Reveal className="max-w-3xl text-left mb-14">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#111111] leading-[1.08] tracking-tight mb-5">
            Atendimento digital <span className="text-[#FF6B00]">rápido e humanizado</span>
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Nossa equipe cuida de toda a comunicação com os hóspedes antes, durante e após o check-out — e também está sempre disponível para atender você pelos nossos canais diretos.
          </p>
        </Reveal>

        {/* Detalhamento do Bento em 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {SUPPORT_PILLARS.map(({ icon: Icon, title, description }) => (
            <Reveal key={title}>
              <article className="h-full bg-white rounded-3xl border border-neutral-200/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl border border-[#FF6B00] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <div className="min-w-0 text-left">
                  <h2 className="text-lg font-bold text-[#111111] mb-2 leading-snug">{title}</h2>
                  <p className="text-sm text-neutral-600 leading-relaxed">{description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Formulário + Canais diretos (WhatsApp, Instagram, Messenger) */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Formulário */}
          <Reveal className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-8 text-left">
              <h2 className="text-2xl font-bold text-[#111111] mb-2">
                Envie uma mensagem para nossa equipe
              </h2>
              <p className="text-sm text-neutral-500 mb-6">
                Preencha os dados abaixo e um consultor da Ihmóveis retornará rapidamente.
              </p>

              {submitted ? (
                <div className="rounded-2xl bg-[#FFF7ED] border border-[#FF6B00]/25 p-6 text-left space-y-3">
                  <div className="inline-flex items-center gap-2 text-[#FF6B00] font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Mensagem enviada com sucesso!</span>
                  </div>
                  <p className="text-sm text-neutral-700">
                    Obrigado, <strong>{name || 'proprietário'}</strong>. Nossa equipe recebeu sua solicitação e entrará em contato em breve.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setName('')
                      setEmail('')
                      setPhone('')
                      setMessage('')
                    }}
                    className="text-sm font-bold text-[#FF6B00] hover:underline"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="support-name" className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                        Nome completo
                      </label>
                      <input
                        id="support-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Seu nome"
                        className="w-full h-11 px-4 rounded-xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                      />
                    </div>

                    <div>
                      <label htmlFor="support-email" className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                        E-mail
                      </label>
                      <input
                        id="support-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="voce@exemplo.com"
                        className="w-full h-11 px-4 rounded-xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="support-phone" className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                        WhatsApp / Telefone
                      </label>
                      <input
                        id="support-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(11) 99999-9999"
                        className="w-full h-11 px-4 rounded-xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                      />
                    </div>

                    <div>
                      <label htmlFor="support-subject" className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                        Assunto
                      </label>
                      <select
                        id="support-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full h-11 px-4 rounded-xl border border-neutral-200 bg-white text-sm font-medium text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                      >
                        <option value="Quero cadastrar meu imóvel">Quero cadastrar meu imóvel</option>
                        <option value="Dúvidas sobre taxas e repasses">Dúvidas sobre taxas e repasses</option>
                        <option value="Suporte ao proprietário">Suporte ao proprietário</option>
                        <option value="Outro assunto">Outro assunto</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="support-message" className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                      Mensagem
                    </label>
                    <textarea
                      id="support-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Conte um pouco sobre o seu imóvel ou sua dúvida..."
                      className="w-full p-4 rounded-xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#FF6B00] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#E05A00] text-white h-12 px-8 rounded-full text-sm sm:text-base font-semibold shadow-md transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enviar mensagem</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Canais diretos: WhatsApp, Instagram e Facebook Messenger */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-8 text-left space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-[#111111] mb-2">
                  Fale direto pelos nossos canais
                </h2>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  Prefere conversar agora? Escolha seu aplicativo favorito e fale diretamente com o time da Ihmóveis.
                </p>
              </div>

              <div className="space-y-3">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-[#FF6B00] hover:bg-[#E05A00] text-white font-semibold transition-colors shadow-sm"
                >
                  <span className="inline-flex items-center gap-3">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white" aria-hidden="true">
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                    </svg>
                    <span>Falar no WhatsApp</span>
                  </span>
                  <span className="text-xs text-white/85">Resposta rápida</span>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-white hover:bg-[#FFF7ED] text-[#111111] border border-neutral-200 hover:border-[#FF6B00]/40 font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <Instagram className="w-5 h-5 text-[#FF6B00]" />
                    <span>Direct no Instagram</span>
                  </span>
                  <span className="text-xs text-neutral-500">@ihmoveis</span>
                </a>

                {/* Facebook Messenger */}
                <a
                  href="https://m.me"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-white hover:bg-[#FFF7ED] text-[#111111] border border-neutral-200 hover:border-[#FF6B00]/40 font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-[#FF6B00]" />
                    <span>Facebook Messenger</span>
                  </span>
                  <span className="text-xs text-neutral-500">Chat online</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </SectionContainer>
    </div>
  )
}
