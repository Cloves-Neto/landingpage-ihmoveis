import { useEffect, useState } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { TrustedManager } from './components/sections/TrustedManager'
import { WhyIHMoveis } from './components/sections/WhyIHMoveis'
import { Solutions } from './components/sections/Solutions'
import { Testimonials } from './components/sections/Testimonials'
import { AppCTA } from './components/sections/AppCTA'
import { IntegrationsPage } from './pages/IntegrationsPage'
import { PricingPage } from './pages/PricingPage'
import { SecurityPage } from './pages/SecurityPage'
import { PropertyManagementPage } from './pages/PropertyManagementPage'
import { MarketingPage } from './pages/MarketingPage'
import { SupportPage } from './pages/SupportPage'
import { HelpCenterPage } from './pages/HelpCenterPage'
import { TutorialsPage } from './pages/TutorialsPage'
import { StatusPage } from './pages/StatusPage'
import { ApiDocsPage } from './pages/ApiDocsPage'

export type PageRoute =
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

const ROUTE_MAP: Record<string, PageRoute> = {
  '/integracoes': 'integracoes',
  '/precos': 'precos',
  '/seguranca': 'seguranca',
  '/gestao-de-imoveis': 'gestao',
  '/marketing': 'marketing',
  '/atendimento': 'atendimento',
  '/central-de-ajuda': 'ajuda',
  '/tutoriais': 'tutoriais',
  '/status': 'status',
  '/api': 'api',
}

function getRouteFromPath(): PageRoute {
  const path = window.location.pathname
  for (const [slug, route] of Object.entries(ROUTE_MAP)) {
    if (path.includes(slug)) return route
  }
  return 'home'
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getRouteFromPath)

  useEffect(() => {
    const onPopState = () => setRoute(getRouteFromPath())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigateTo = (target: string) => {
    const mappedRoute = ROUTE_MAP[target]
    if (mappedRoute) {
      if (route !== mappedRoute) {
        window.history.pushState({}, '', target)
        setRoute(mappedRoute)
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const goHomeAndScroll = () => {
      if (target === 'top' || target === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        const element = document.querySelector(target)
        element?.scrollIntoView({ behavior: 'smooth' })
      }
    }

    if (route !== 'home') {
      window.history.pushState({}, '', '/')
      setRoute('home')
      setTimeout(goHomeAndScroll, 80)
    } else {
      goHomeAndScroll()
    }
  }

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Navbar currentRoute={route} onNavigate={navigateTo} />
      <main>
        {route === 'integracoes' ? (
          <IntegrationsPage onBackHome={() => navigateTo('top')} />
        ) : route === 'precos' ? (
          <PricingPage
            onBackHome={() => navigateTo('top')}
            onOpenIntegrations={() => navigateTo('/integracoes')}
          />
        ) : route === 'seguranca' ? (
          <SecurityPage onBackHome={() => navigateTo('top')} />
        ) : route === 'gestao' ? (
          <PropertyManagementPage
            onBackHome={() => navigateTo('top')}
            onOpenIntegrations={() => navigateTo('/integracoes')}
            onOpenPricing={() => navigateTo('/precos')}
          />
        ) : route === 'marketing' ? (
          <MarketingPage
            onBackHome={() => navigateTo('top')}
            onOpenIntegrations={() => navigateTo('/integracoes')}
          />
        ) : route === 'atendimento' ? (
          <SupportPage onBackHome={() => navigateTo('top')} />
        ) : route === 'ajuda' ? (
          <HelpCenterPage onBackHome={() => navigateTo('top')} />
        ) : route === 'tutoriais' ? (
          <TutorialsPage
            onBackHome={() => navigateTo('top')}
            onOpenSupport={() => navigateTo('/atendimento')}
          />
        ) : route === 'status' ? (
          <StatusPage onBackHome={() => navigateTo('top')} />
        ) : route === 'api' ? (
          <ApiDocsPage onBackHome={() => navigateTo('top')} />
        ) : (
          <>
            <Hero />
            <About />
            <TrustedManager />
            <WhyIHMoveis />
            <Solutions />
            <Testimonials />
            <AppCTA />
          </>
        )}
      </main>
      <Footer onNavigate={navigateTo} />
    </div>
  )
}
