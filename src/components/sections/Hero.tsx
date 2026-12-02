import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionContainer } from '../layout/SectionContainer'

const LINE_1 = 'Gestão completa do seu imóvel '
const LINE_2 = 'na palma da mão'

export function Hero() {
  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <SectionContainer as="section" className="relative pt-20 md:pt-24 pb-10 md:pb-16">
      {/* Main Minimalist Hero Card */}
      <div className="relative bg-[#111111] rounded-3xl md:rounded-[2rem] min-h-[580px] sm:min-h-[540px] lg:min-h-[500px] xl:min-h-[560px] p-6 sm:p-8 lg:p-11 xl:p-16 overflow-hidden text-white shadow-2xl flex flex-col justify-center md:justify-end">
        {/* Background image: começa com blur e vai ficando nítida */}
        <motion.img
          src="/sobre/backgound.png"
          alt=""
          aria-hidden="true"
          initial={{ filter: 'blur(18px)', scale: 1.07, opacity: 0.65 }}
          animate={{ filter: 'blur(0px)', scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Left-to-right black gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/75 to-black/35"
          aria-hidden="true"
        />

        {/* Subtle brand glow */}
        <div
          className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#FF6B00]/15 rounded-full blur-[90px] pointer-events-none"
          aria-hidden="true"
        />

        {/* Top-right minimalist editorial tagline (desktop) */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.55, ease: 'easeOut' }}
          className="hidden md:flex flex-col items-end text-right absolute top-10 right-10 lg:top-12 lg:right-14 z-10"
        >
          <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-white/80 leading-relaxed">
            Gestão Inteligente
            <br />
            Mais Rentabilidade
            <br />
            Zero Burocracia
          </p>
          <span className="w-10 h-0.5 bg-[#FFB800] mt-3 rounded-full" />
        </motion.div>

        {/* Left-aligned main content */}
        <div className="relative z-10 max-w-2xl space-y-4 sm:space-y-5 xl:space-y-6 pt-0 md:pt-10 lg:pt-12 xl:pt-20">
          {/* Prova social (fade-in com delay) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45, ease: 'easeOut' }}
            className="flex items-center gap-3"
          >
            <div className="flex -space-x-2.5">
              {['A', 'M', 'R', 'C'].map((letter, i) => (
                <div
                  key={i}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FFB800] border-2 border-[#111111] flex items-center justify-center text-xs font-bold text-[#111111]"
                  aria-hidden="true"
                >
                  {letter}
                </div>
              ))}
            </div>
            <div className="text-white/90 text-sm sm:text-base">
              <span className="font-bold text-white">+400 imóveis</span>
              <span className="text-white/75"> gerenciados</span>
            </div>
          </motion.div>

          {/* H1 sem capitalize + efeito typing */}
          <h1
            aria-label={`${LINE_1}${LINE_2}`}
            className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.08] tracking-tight text-white"
          >
            <span aria-hidden="true">
              {LINE_1.split('').map((char, idx) => (
                <motion.span
                  key={`l1-${idx}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.04, delay: 0.75 + idx * 0.036 }}
                >
                  {char}
                </motion.span>
              ))}
              <span className="text-[#FF6B00]">
                {LINE_2.split('').map((char, idx) => (
                  <motion.span
                    key={`l2-${idx}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: 0.04,
                      delay: 0.75 + (LINE_1.length + idx) * 0.036,
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0, 1, 0] }}
                transition={{
                  duration: 2.4,
                  delay: 0.75,
                  times: [0, 0.25, 0.5, 0.75, 1],
                }}
                className="inline-block w-[3px] h-[0.85em] bg-[#FF6B00] ml-1 align-middle rounded-full"
              />
            </span>
          </h1>

          {/* Parágrafo (fade-in após typing) */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 2.15, ease: 'easeOut' }}
            className="text-base sm:text-lg text-white/80 max-w-lg leading-relaxed"
          >
            Acompanhe reservas, ganhos e ocupação em tempo real. Gestão profissional para aluguel por temporada sem complicação.
          </motion.p>

          {/* Botões com efeito de cair de cima */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <motion.button
              type="button"
              onClick={() => scrollTo('#app')}
              initial={{ opacity: 0, y: -28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 180,
                damping: 22,
                delay: 2.45,
              }}
              className="inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#E05A00] text-white h-12 px-7 rounded-full text-sm sm:text-base font-semibold shadow-lg hover:shadow-[#FF6B00]/30 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
              <span>Começar Agora</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollTo('#features')}
              initial={{ opacity: 0, y: -28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 180,
                damping: 22,
                delay: 2.65,
              }}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white h-12 px-7 rounded-full text-sm sm:text-base font-semibold backdrop-blur-md border border-white/20 transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 text-white"
                aria-hidden="true"
              >
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
              </svg>
              <span>Falar com Consultor</span>
            </motion.button>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}
