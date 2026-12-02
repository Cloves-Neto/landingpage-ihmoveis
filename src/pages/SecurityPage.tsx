import {
  ArrowLeft,
  BellRing,
  FileCheck2,
  Lock,
  Scale,
  Share2,
  ShieldCheck,
  Trash2,
} from 'lucide-react'
import { SectionContainer } from '../components/layout/SectionContainer'
import { Reveal } from '../components/shared/Reveal'

const SECURITY_CARDS = [
  {
    icon: Scale,
    title: 'Taxas e políticas das plataformas parceiras',
    description:
      'Trabalhamos com taxas e valores dentro das políticas e ajustes de cada empresa parceira (Airbnb, Booking, VRBO, Google e OLX). Por serem regras próprias de cada canal, essas condições estão sujeitas a mudanças sem aviso prévio por parte das plataformas.',
  },
  {
    icon: BellRing,
    title: 'Taxa da Ihmóveis com aviso programado',
    description:
      'A taxa de gestão da Ihmóveis conta com aviso programado aos proprietários e pode passar por variações conforme correções anuais e taxas inflacionárias, sempre comunicadas com antecedência e transparência.',
  },
  {
    icon: FileCheck2,
    title: 'Conformidade total com a LGPD',
    description:
      'A segurança dos dados e o tratamento de todas as informações cadastrais, operacionais e financeiras seguem rigorosamente a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).',
  },
  {
    icon: Lock,
    title: 'Dados salvos criptografados',
    description:
      'Todas as informações sensíveis e documentos armazenados em nossa plataforma são salvos com criptografia, protegendo sua conta, seus imóveis e seus dados bancários contra acessos não autorizados.',
  },
  {
    icon: Trash2,
    title: 'Solicitação e exclusão de dados',
    description:
      'Você tem controle total sobre suas informações: seus dados podem ser solicitados para consulta/portabilidade ou apagados definitivamente a qualquer momento através dos nossos canais de atendimento.',
  },
  {
    icon: Share2,
    title: 'Compartilhamento estritamente necessário',
    description:
      'Compartilhamos informações do proprietário com empresas terceiras (como portais de reserva, gateways de pagamento e obrigações legais) apenas quando estritamente necessário para a prestação do serviço.',
  },
]

interface SecurityPageProps {
  onBackHome: () => void
}

export function SecurityPage({ onBackHome }: SecurityPageProps) {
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
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Privacidade, LGPD e Transparência</span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#111111] leading-[1.08] tracking-tight mb-5">
            Segurança e <span className="text-[#FF6B00]">proteção dos seus dados</span>
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Entenda como protegemos suas informações com criptografia e conformidade à LGPD, e como funcionam nossas políticas de taxas e compartilhamento com parceiros.
          </p>
        </Reveal>

        {/* Grid de Políticas e Garantias */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {SECURITY_CARDS.map(({ icon: Icon, title, description }) => (
            <Reveal key={title}>
              <article className="h-full bg-white rounded-3xl border border-neutral-200/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.06)] p-6 sm:p-7 flex items-start gap-4 sm:gap-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border border-[#FF6B00] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <div className="min-w-0">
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

        {/* Bloco de Contato / Solicitação LGPD */}
        <Reveal>
          <div className="bg-[#111111] rounded-3xl p-8 sm:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative overflow-hidden">
            <div
              className="absolute -top-16 -right-16 w-56 h-56 bg-[#FF6B00]/25 rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-2xl space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#FFB800]">
                Canal de Privacidade • LGPD
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold">
                Precisa consultar ou solicitar a exclusão dos seus dados?
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                Nossa equipe de privacidade atende solicitações de acesso, correção ou exclusão definitiva de dados conforme a LGPD de forma simples e transparente.
              </p>
            </div>
            <a
              href="mailto:privacidade@ihmoveis.com.br"
              className="relative z-10 inline-flex items-center justify-center bg-[#FF6B00] hover:bg-[#E05A00] text-white h-12 px-7 rounded-full text-sm sm:text-base font-semibold shadow-lg transition-colors flex-shrink-0"
            >
              privacidade@ihmoveis.com.br
            </a>
          </div>
        </Reveal>
      </SectionContainer>
    </div>
  )
}
