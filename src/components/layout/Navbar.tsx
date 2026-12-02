import { useEffect, useState } from 'react'
import { ChevronDown, Menu, Users, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

interface NavSubItem {
  label: string
  target: string
}

interface NavItem {
  label: string
  target: string
  children?: NavSubItem[]
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', target: 'top' },
  { label: 'Sobre', target: '#about' },
  {
    label: 'Produto',
    target: '/integracoes',
    children: [
      { label: 'Recursos', target: '#why' },
      { label: 'Integrações', target: '/integracoes' },
      { label: 'Preços', target: '/precos' },
      { label: 'Segurança', target: '/seguranca' },
    ],
  },
  {
    label: 'Soluções',
    target: '#features',
    children: [
      { label: 'Gestão de Imóveis', target: '/gestao-de-imoveis' },
      { label: 'Marketing', target: '/marketing' },
      { label: 'Atendimento', target: '/atendimento' },
    ],
  },
  {
    label: 'Suporte',
    target: '#app',
    children: [
      { label: 'Central de Ajuda', target: '/central-de-ajuda' },
      { label: 'Tutoriais em Vídeo', target: '/tutoriais' },
      { label: 'Status', target: '/status' },
      { label: 'API', target: '/api' },
    ],
  },
  { label: 'App', target: '#app' },
]

interface NavbarProps {
  currentRoute:
    | 'home'
    | 'integracoes'
    | 'precos'
    | 'seguranca'
    | 'gestao'
    | 'marketing'
    | 'atendimento'
    | 'ajuda'
    | 'tutoriais'
    | 'status'
    | 'api'
  onNavigate: (target: string) => void
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeTarget, setActiveTarget] = useState<string>(
    currentRoute === 'home' ? 'top' : '/integracoes'
  )
  const [isScrolled, setIsScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)

  useEffect(() => {
    if (currentRoute !== 'home') {
      setActiveTarget('/integracoes')
    } else {
      setActiveTarget('top')
    }
  }, [currentRoute])

  // Scroll spy + estado de scroll do menu
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
      if (currentRoute !== 'home') {
        setActiveTarget('/integracoes')
        return
      }
      const scrollPosition = window.scrollY + window.innerHeight * 0.35

      if (window.scrollY < 160) {
        setActiveTarget('top')
        return
      }

      const sectionTargets = ['#app', '#features', '#why', '#about']
      for (const selector of sectionTargets) {
        const el = document.querySelector<HTMLElement>(selector)
        if (el) {
          const top = el.offsetTop
          if (scrollPosition >= top) {
            setActiveTarget(selector)
            return
          }
        }
      }

      setActiveTarget('top')
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [currentRoute])

  // Desabilitar scroll do body quando o menu mobile estiver aberto
  useEffect(() => {
    if (mobileOpen) {
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = previousOverflow
      }
    }
  }, [mobileOpen])

  const handleNavigate = (target: string) => {
    setMobileOpen(false)
    setOpenDropdown(null)
    setMobileExpanded(null)
    setActiveTarget(target)
    onNavigate(target)
  }

  return (
    <>
      {/* Floating centered top navbar */}
      <header className="fixed top-4 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto w-full max-w-4xl rounded-full p-[1px] transition-all duration-500 delay-100 ${
            isScrolled
              ? 'md:bg-gradient-to-r md:from-neutral-200/90 md:via-neutral-100/60 md:to-neutral-200/90 md:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.12)]'
              : 'bg-none shadow-none'
          }`}
        >
          <nav
            aria-label="Navegação principal"
            className={`w-full rounded-full px-3 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4 transition-all duration-500 delay-100 bg-transparent ${
              isScrolled
                ? 'md:bg-white/90 md:backdrop-blur-md'
                : 'backdrop-blur-0'
            }`}
          >
            {/* Ícone Ihmóveis (círculo com bg branco no mobile) */}
            <button
              type="button"
              onClick={() => handleNavigate('top')}
              className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] rounded-full flex-shrink-0"
              aria-label="Ihmóveis - Voltar ao topo"
            >
              <span className="flex w-10 h-10 rounded-full overflow-hidden items-center justify-center bg-white/95 backdrop-blur-md shadow-md border border-neutral-200/70 md:bg-transparent md:backdrop-blur-0 md:shadow-none md:border-none">
                <img
                  src="/sobre/icone-ihmoveis.svg"
                  alt="Ihmóveis"
                  className="w-full h-full object-contain scale-150"
                />
              </span>
            </button>

            {/* Desktop links com dropdown e border-bottom laranja na seção ativa */}
            <div className="hidden md:flex items-center gap-5 lg:gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  activeTarget === item.target &&
                  !(item.label === 'Suporte' && activeTarget === '#app')
                const hasDropdown = Boolean(item.children?.length)
                const isOpen = openDropdown === item.label

                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                    onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (hasDropdown) {
                          setOpenDropdown(isOpen ? null : item.label)
                        } else {
                          handleNavigate(item.target)
                        }
                      }}
                      aria-expanded={hasDropdown ? isOpen : undefined}
                      aria-haspopup={hasDropdown ? 'menu' : undefined}
                      className={`py-1.5 text-sm font-semibold border-b-2 transition-colors inline-flex items-center gap-1 whitespace-nowrap ${
                        isActive || isOpen
                          ? 'text-[#FF6B00] border-[#FF6B00]'
                          : 'text-[#111111] border-transparent hover:text-[#FF6B00]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#FF6B00]' : ''
                          }`}
                        />
                      )}
                    </button>

                    {/* Dropdown menu */}
                    <AnimatePresence>
                      {hasDropdown && isOpen && (
                        <motion.div
                          role="menu"
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50"
                        >
                          <div className="w-52 bg-white rounded-2xl border border-neutral-200/80 shadow-xl shadow-black/10 p-2 flex flex-col gap-0.5">
                            {item.children!.map((sub) => (
                              <button
                                key={sub.label}
                                type="button"
                                role="menuitem"
                                onClick={() => handleNavigate(sub.target)}
                                className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#111111] hover:bg-[#FFF7ED] hover:text-[#FF6B00] transition-colors"
                              >
                                {sub.label}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>

            {/* CTA Desktop + Burger Mobile */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleNavigate('#app')}
                className="h-9 hidden md:inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#E05A00] text-white px-5 rounded-full text-sm font-semibold shadow-sm hover:shadow-md hover:shadow-[#FF6B00]/25 transition-all whitespace-nowrap"
              >
                <Users className="w-4 h-4" />
                <span>Entrar</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="inline-flex items-center justify-center h-10 w-10 md:hidden text-[#111111] bg-white/95 backdrop-blur-md shadow-md border border-neutral-200/70 hover:bg-neutral-50 rounded-full transition-colors"
                aria-label="Abrir menu"
                aria-haspopup="dialog"
                aria-expanded={mobileOpen}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </nav>
        </motion.div>
      </header>

      {/* Mobile Fullscreen Drawer (desliza da direita para esquerda e cobre a tela toda) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-[60] md:hidden bg-white flex flex-col justify-between p-6 overflow-y-auto transition-transform duration-300 ease-out ${
          mobileOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
        }`}
      >
        {/* Topo do menu mobile */}
        <div className="flex items-center justify-between flex-shrink-0">
          <button
            type="button"
            onClick={() => handleNavigate('top')}
            className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center"
            aria-label="Ihmóveis"
          >
            <img
              src="/sobre/icone-ihmoveis.svg"
              alt="Ihmóveis"
              className="w-full h-full object-contain scale-150"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="h-10 w-10 rounded-full flex items-center justify-center text-[#111111] hover:bg-neutral-100 transition-colors"
            aria-label="Fechar menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Links centralizados com submenus expansíveis */}
        <div className="flex-1 flex flex-col items-center justify-center gap-4 py-8">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeTarget === item.target &&
              !(item.label === 'Suporte' && activeTarget === '#app')
            const hasDropdown = Boolean(item.children?.length)
            const isExpanded = mobileExpanded === item.label

            return (
              <div key={item.label} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => {
                    if (hasDropdown) {
                      setMobileExpanded(isExpanded ? null : item.label)
                    } else {
                      handleNavigate(item.target)
                    }
                  }}
                  className={`py-1.5 text-2xl font-bold border-b-2 transition-colors inline-flex items-center gap-2 ${
                    isActive || isExpanded
                      ? 'text-[#FF6B00] border-[#FF6B00]'
                      : 'text-[#111111] border-transparent hover:text-[#FF6B00]'
                  }`}
                >
                  <span>{item.label}</span>
                  {hasDropdown && (
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-[#FF6B00]' : ''
                      }`}
                    />
                  )}
                </button>

                {hasDropdown && isExpanded && (
                  <div className="flex flex-col items-center gap-2 mt-3 mb-2">
                    {item.children!.map((sub) => (
                      <button
                        key={sub.label}
                        type="button"
                        onClick={() => handleNavigate(sub.target)}
                        className="text-base font-medium text-neutral-600 hover:text-[#FF6B00] transition-colors py-1"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          })}

          <button
            type="button"
            onClick={() => handleNavigate('#app')}
            className="mt-4 h-12 px-10 inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#E05A00] text-white rounded-full text-base font-semibold shadow-md transition-all"
          >
            <Users className="w-5 h-5" />
            <span>Entrar</span>
          </button>
        </div>

        <div className="text-center text-xs text-neutral-400 flex-shrink-0">
          © 2026 Ihmóveis
        </div>
      </div>
    </>
  )
}
