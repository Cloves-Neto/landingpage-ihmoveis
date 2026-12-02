import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'
import { StoreBadge } from '../shared/StoreBadge'
import { SectionContainer } from './SectionContainer'

const FOOTER_COLUMNS = [
  {
    title: 'Produto',
    links: ['Recursos', 'Integrações', 'Preços', 'Segurança'],
  },
  {
    title: 'Soluções',
    links: ['Gestão de Imóveis', 'Marketing', 'Atendimento'],
  },
  {
    title: 'Suporte',
    links: ['Central de Ajuda', 'Tutoriais em Vídeo', 'Status', 'API'],
  },
]

const SOCIALS = [
  { name: 'Instagram', icon: Instagram },
  { name: 'Twitter', icon: Twitter },
  { name: 'LinkedIn', icon: Linkedin },
  { name: 'Facebook', icon: Facebook },
]

interface FooterProps {
  onNavigate?: (target: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (label: string) => {
    if (label === 'Integrações') {
      onNavigate?.('/integracoes')
      return
    }
    if (label === 'Preços') {
      onNavigate?.('/precos')
      return
    }
    if (label === 'Segurança' || label === 'Privacidade') {
      onNavigate?.('/seguranca')
      return
    }
    if (label === 'Gestão de Imóveis') {
      onNavigate?.('/gestao-de-imoveis')
      return
    }
    if (label === 'Marketing') {
      onNavigate?.('/marketing')
      return
    }
    if (label === 'Atendimento') {
      onNavigate?.('/atendimento')
      return
    }
    if (label === 'Central de Ajuda') {
      onNavigate?.('/central-de-ajuda')
      return
    }
    if (label === 'Tutoriais em Vídeo') {
      onNavigate?.('/tutoriais')
      return
    }
    if (label === 'Status') {
      onNavigate?.('/status')
      return
    }
    if (label === 'API') {
      onNavigate?.('/api')
      return
    }
    if (onNavigate) {
      onNavigate('top')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-white border-t border-neutral-200/80 py-14 md:py-16">
      <SectionContainer>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-12 text-center md:text-left">
          {/* Coluna da marca */}
          <div className="lg:col-span-2 flex flex-col items-center md:items-start">
            <div className="h-12 overflow-hidden flex items-center justify-center md:justify-start mb-5">
              <img
                src="/sobre/logo-principal-ihmoveis.svg"
                alt="Ihmóveis"
                className="h-24 w-auto object-contain -my-6"
              />
            </div>
            <p className="text-neutral-600 leading-relaxed mb-6 max-w-sm text-sm sm:text-base">
              Ihmóveis é a sua plataforma de gestão inteligente para aluguéis por temporada. Transforme seu imóvel em uma fonte de renda passiva.
            </p>

            {/* Sociais */}
            <div className="flex justify-center md:justify-start gap-3 mb-7">
              {SOCIALS.map(({ name, icon: Icon }) => (
                <a
                  key={name}
                  href="#app"
                  aria-label={name}
                  className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-[#FF6B00] text-neutral-700 hover:text-white flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* App badges em row */}
            <div className="flex flex-row flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3">
              <StoreBadge store="apple" variant="dark" />
              <StoreBadge store="google" variant="dark" />
            </div>
          </div>

          {/* Colunas de links */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col items-center md:items-start">
              <h3 className="font-bold text-[#111111] mb-4">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(label)}
                      className="text-sm sm:text-base text-neutral-600 hover:text-[#FF6B00] transition-colors text-center md:text-left"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Barra inferior */}
        <div className="border-t border-neutral-200/70 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-500">
            © 2026 Ihmóveis. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            {['Privacidade', 'Termos', 'Cookies'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleLinkClick(item)}
                className="text-sm text-neutral-600 hover:text-[#FF6B00] transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </SectionContainer>
    </footer>
  )
}
