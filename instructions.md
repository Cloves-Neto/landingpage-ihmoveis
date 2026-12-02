# Clone exato — `https://ihmoveis.netlify.app/` (Welhome)

> Documento de instrução para reconstruir a landing page **componente por componente, com o mesmo design**.
> Referência visual: `_reference-desktop.png` (1440×7039, página inteira) e `_reference-mobile.png` (375×11565, página inteira — viewport de 390px, 375px de largura útil por causa da barra de rolagem), nesta mesma pasta.
> Todos os valores abaixo foram extraídos do site em produção (DOM + `getComputedStyle`), não são estimativas.

---

## 1. Resumo do alvo

| Item | Valor |
|---|---|
| Título | `Welhome - Gestão Inteligente de Imóveis` |
| Descrição | `Gestão inteligente de imóveis para Airbnb e Booking` |
| `theme-color` | `#142733` |
| Idioma declarado | `en` (conteúdo em pt-BR → usar `lang="pt-BR"` no clone) |
| Tipo | SPA client-side (Vite + React + Tailwind, gerado pelo Lovable, hospedado na Netlify) |
| Altura total (desktop 1440) | 7.039 px (mobile 390 → 11.565 px) |
| Páginas | Apenas uma (`/`). Nav e footer usam `button`/`href="#"` — não há rotas reais |

Seções, na ordem (com os seletores/id usados pelo site):

1. `nav` fixa
2. `section` (hero, **sem id**)
3. `section#about` — Sobre Nós
4. `section` (sem id) — Por que escolher a Welhome?
5. `section#features` — Soluções
6. `section` (sem id) — Depoimentos
7. `section#app` — CTA do app
8. `section` vazia (sem id, sem conteúdo, `className=""`) → **pode ser removida no clone**
9. `footer`

---

## 2. Stack recomendada para o clone

- **Vite + React 18/19 + TypeScript**
- **Tailwind CSS 3.4** (o site usa classes utilitárias do Tailwind 3; arbitraries como `bg-[#142733]`, `text-[#e86f4b]`)
- **shadcn/ui** para `Button`, `Card`, `Sheet` (menu mobile) — as classes do site batem exatamente com o `Button` do shadcn (`inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:...`)
- **lucide-react** para todos os ícones
- **framer-motion** (opcional) — o site **não** usa framer-motion; usa CSS keyframes. Prefira CSS puro para fidelidade.
- Fonte: **Rethink Sans** via Google Fonts

```bash
pnpm create vite@latest . --template react-ts
pnpm add -D tailwindcss@3.4 postcss autoprefixer
pnpm dlx tailwindcss init -p
pnpm add lucide-react class-variance-authority clsx tailwind-merge
pnpm dlx shadcn@latest init
```

### Estrutura de arquivos sugerida

```
src/
  main.tsx
  App.tsx
  index.css                  # tokens HSL + keyframes + utilitários animate-*
  components/
    layout/Navbar.tsx
    layout/Footer.tsx
    sections/Hero.tsx
    sections/About.tsx
    sections/WhyWelhome.tsx
    sections/Solutions.tsx
    sections/Testimonials.tsx
    sections/AppCTA.tsx
    shared/SectionHeading.tsx      # h2 com palavra coral + SVG (underline/elipse)
    shared/StoreBadge.tsx          # App Store / Google Play
    shared/PartnerLogos.tsx        # logos dos 6 parceiros
    ui/button.tsx  ui/card.tsx  ui/sheet.tsx
  lib/utils.ts
public/
  logo-welhome-open-window.png
  mockup.png
  sobre/{booking,expedia,airbnb,vrbo,google,welhome}.png
```

---

## 3. Design tokens

### 3.1 Cores (variáveis em HSL, `index.css`)

```css
:root {
  --background: 0 0% 100%;          /* #FFFFFF */
  --foreground: 200 43% 13%;        /* #142733 (texto principal / superfícies escuras) */
  --card: 0 0% 100%;
  --card-foreground: 200 43% 13%;
  --popover: 0 0% 100%;
  --popover-foreground: 200 43% 13%;
  --primary: 14 81% 60%;            /* #E86F4B — coral (cor de marca) */
  --primary-foreground: 0 0% 100%;
  --secondary: 25 26% 71%;          /* #C8B2A2 */
  --secondary-foreground: 200 43% 13%;
  --muted: 28 42% 88%;              /* #EDE1D4 */
  --muted-foreground: 200 43% 13%;
  --accent: 178 25% 68%;            /* #99C2C0 — verde-água */
  --accent-foreground: 200 43% 13%;
  --destructive: 0 84% 60%;
  --destructive-foreground: 0 0% 100%;
  --border: 28 20% 85%;             /* #E0D8D1 */
  --input: 28 20% 85%;
  --ring: 200 43% 13%;
  --radius: 0.5rem;
}
```

Cores que aparecem como **valores arbitrários hard-coded** (não vêm das variáveis) e devem ser replicadas:

| Uso | Valor |
|---|---|
| Fundo do hero / cards de solução / CTA do app / footer badges | `#142733` |
| Hover dos cards escuros | `#1f3140` |
| Hover do botão primário | `#d65f3b` |
| Coral de destaque (palavras, ícones, links hover) | `#e86f4b` |
| Blob decorativo coral | `#e86f4b` a 20% (`bg-[#e86f4b]/20`) |
| Blob decorativo claro | `#a9c8c6` a 10% |
| Verde-água em textos/ícones do hero e barras do gráfico | `#a9c8c6` |
| Texto secundário em fundo claro | `slate-600` (#475569) |
| Texto secundário em fundo escuro | `slate-300` / `white/70` / `white/60` |
| Bordas claras | `border-slate-100` (#f1f5f9) |
| Verde de variação positiva | `green-500` / `green-400` |
| Hover do link do footer | coral `#e86f4b` |
| Hover do footer app badge | `#1f3a4a` |

### 3.2 Tipografia

- Família: `"Rethink Sans", system-ui, sans-serif` — pesos 400/500/600/700 + itálicos.

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Rethink+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap" rel="stylesheet" />
```

- Body: `16px / 24px`, cor `#13262F` (o `--foreground` renderiza `rgb(19, 38, 47)`), fundo branco.
- `h1`, `h2`, `h3` usam `font-bold` + `leading-tight`/`leading-relaxed` conforme a tabela.

Escala efetiva (desktop 1440 / mobile 390):

| Elemento | Desktop | Mobile |
|---|---|---|
| H1 hero | 72px / lh 72px / ls −1.8px | 30px |
| H2 "Sobre Nós" | 60px (`text-6xl`) | 36px (`text-4xl`) |
| H2 "Por que escolher" | 48px (`clamp(1.75rem,5vw,3rem)`) | ~28px |
| H2 "Soluções" | 56px (`clamp(2rem,5vw,3.5rem)`) | 32px |
| H2 "Depoimentos" | 48px (`text-5xl`) | 36px |
| H2 "CTA app" | 72px (`lg:text-7xl`) | 24px (`text-2xl`) |
| H3 dos cards de solução | 32px (cards 1–3) / 28px (cards 4–6) | 24px / 20px |
| H3 das features ("Precificação dinâmica") | 36px (`clamp(1.5rem,4vw,2.25rem)`) | 24px |
| Parágrafo hero | 20px (`md:text-xl`) | 16px |
| Parágrafo "Sobre" | 20px (`md:text-xl`) | 18px |

### 3.3 Espaçamento, raio e sombras

- Container: `container mx-auto` com `px-4 md:px-6` (navbar) ou `px-6` (seções). `max-w-7xl` (1280px) nas seções largas, `max-w-4xl` nos cabeçalhos de texto.
- Breakpoints Tailwind padrão: `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.
- Navbar: `h-16` mobile / `h-20` desktop (64 / 80 px).
- Seções: `py-24` (96px) nas seções claras; hero `pt-16 md:pt-20 pb-12 md:pb-16`; CTA do app `py-12 md:py-20`; footer `py-16`.
- Seção "Por que escolher": `padding: 72px 32px` no desktop.
- Raios: `rounded-lg` 8px (cards de solução), `rounded-xl` 12px, `rounded-2xl` 16px (cards de vidro, depoimentos), `rounded-3xl` 24px (painel do hero, cards de gráfico), `rounded-[2rem]` 32px (hero desktop), `rounded-[2.5rem]` 40px (CTA do app desktop), botões `rounded-full`.
- Sombras: `shadow-sm` nos cards base, `shadow-lg`/`shadow-xl` nos flutuantes, `shadow-2xl` nos painéis escuros e cards de dados. Botão primário: `shadow-lg`, no hover `hover:shadow-[#e86f4b]/20`.

### 3.4 Animações (CSS puro, exatamente estas)

```css
@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
.animate-float { animation: float 6s ease-in-out infinite; }

@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.animate-fade-in { animation: fadeIn .3s ease-out 1 both; }

@keyframes scroll-right { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes scroll-left  { from { transform: translateX(-50%); } to { transform: translateX(0); } }
.animate-scroll-right { animation: scroll-right 30s linear infinite; }
.animate-scroll-left  { animation: scroll-left 30s linear infinite; }
.animate-scroll-right:hover, .animate-scroll-left:hover { animation-play-state: paused; }
```

Adicionar no clone (não existe no original, mas é boa prática):
```css
@media (prefers-reduced-motion: reduce) {
  .animate-float, .animate-fade-in, .animate-scroll-right, .animate-scroll-left { animation: none !important; }
}
```

---

## 4. Componentes — especificação por seção

### 4.1 `Navbar` (fixa)

Estrutura e classes exatas:

```html
<nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/70 backdrop-blur-md">
  <div class="container mx-auto px-4 md:px-6">
    <div class="flex items-center justify-between h-16 md:h-20">
      <div class="flex-shrink-0">
        <img src="/logo-welhome-open-window.png" alt="Welhome" class="h-8 md:h-10 w-auto object-contain" />
      </div>
      <div class="hidden md:flex items-center gap-2">
        <button class="px-4 py-2 rounded-full text-sm font-semibold text-[#142733] hover:bg-slate-100 transition-colors">Home</button>
        <button ...>Sobre</button>
        <button ...>Soluções</button>
        <button ...>App</button>
      </div>
      <div class="flex items-center gap-3">
        <button class="h-10 hidden md:inline-flex items-center justify-center gap-2 bg-[#e86f4b] hover:bg-[#d65f3b] text-white px-6 py-2 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-all">Entrar</button>
        <button class="inline-flex items-center justify-center h-10 w-10 md:hidden text-[#142733] hover:bg-slate-100" aria-haspopup="dialog" aria-expanded="false">
          <Menu class="h-5 w-5" /> <!-- lucide Menu -->
        </button>
      </div>
    </div>
  </div>
</nav>
```

Comportamento:
- Fundo `white/70` + `backdrop-blur-md` sempre (no original a classe `transition-all duration-300` existe, mas **não** há mudança de estado no scroll — pode implementar o mesmo ou adicionar `shadow-sm` após 20px de scroll como melhoria opcional).
- Links são `button` (não âncoras) porque fazem `scrollIntoView` suave para `#about`, `#features`, `#app`. No clone: usar `button` com `onClick` → `document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })`.
- "Home" volta ao topo (`window.scrollTo({ top: 0, behavior: 'smooth' })`).
- "Entrar": no original `hidden md:inline-flex` (some no mobile sem substituição).
- Mobile: hamburger abre um `Sheet` (Radix, daí `aria-haspopup="dialog"`) com os 4 links + "Entrar". O original **não tem** o conteúdo do drawer no DOM até abrir — implemente com shadcn `Sheet` (`side="right"`), itens com a mesma pill de hover.
- Sombra/elevação: nada além do blur; não é sticky colorido.

### 4.2 `Hero`

Seção:

```html
<section class="relative px-4 md:px-6 text-white pt-16 md:pt-20 pb-12 md:pb-16 overflow-hidden">
  <div class="bg-[#142733] rounded-3xl md:rounded-[2rem] p-6 md:p-10 lg:p-12 relative overflow-hidden text-white shadow-2xl">
    <!-- blobs -->
    <div class="absolute top-0 right-0 w-[600px] h-[600px] bg-[#e86f4b]/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
    <div class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#a9c8c6]/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4"></div>

    <div class="relative z-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
      <!-- coluna esquerda --> ...
      <!-- coluna direita (mock) --> ...
    </div>
  </div>
</section>
```

Painel: 720px de altura no desktop 1440, largura 1392px (com margem de 24px de cada lado via `px-6`).

**Coluna esquerda** (`div.space-y-6 md:space-y-8`):

1. **Prova social** — `div.flex items-center gap-3 mb-4`
   - `div.flex -space-x-3` com **4** círculos `w-10 h-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 border-2 border-white/20`.
     > Os avatares do original são **placeholders em gradiente cinza**, sem imagens. Reproduza assim (ou troque por fotos reais se o cliente fornecer).
   - Texto: `div.text-white/90` → `<span class="font-bold text-white">+400 imóveis</span><span class="text-sm"> gerenciados</span>`

2. **H1** — `text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight`
   - Conteúdo: `Gestão Completa do Seu Imóvel ` + `<span class="text-[#e86f4b]">na Palma da Mão</span>`

3. **Parágrafo** — `text-base sm:text-lg md:text-xl text-white/70 max-w-xl leading-relaxed`
   - `Controle total com nosso app: acompanhe reservas, ganhos e ocupação em tempo real. Gestão profissional sem complicação.`

4. **CTAs** — `div.flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2`
   - Primário: `py-2 bg-[#e86f4b] hover:bg-[#d65f3b] text-white h-12 sm:h-14 px-6 sm:px-8 rounded-full text-base sm:text-lg font-semibold shadow-lg hover:shadow-[#e86f4b]/20 transition-all` → texto `Começar Agora` + ícone (seta `ArrowRight`, `size-4` — o site tem um svg após o texto). Ação: `scrollIntoView` de `#app` (ou abrir contato).
   - Secundário: `py-2 bg-white/10 hover:bg-white/20 text-white h-12 sm:h-14 px-6 sm:px-8 rounded-full text-base sm:text-lg font-semibold backdrop-blur-md border border-white/10 transition-all` → `Falar com Consultor` (sem ícone).

5. **App badges** — `div.pt-2`
   - Label: `p.text-white/60 text-sm mb-3` → `Baixe nosso app:`
   - Linha: `div.flex flex-row gap-2`
   - Badge App Store: `inline-flex items-center gap-2 px-3 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#142733] shadow-md`
     - Ícone `Apple` (lucide) e texto em duas linhas: `text-[10px] leading-none opacity-80` → `Download on the`; `text-base font-semibold leading-none mt-0.5` → `App Store`
   - Badge Google Play: mesmo estilo com `px-5`; textos `GET IT ON` / `Google Play`; ícone `Play` (preenchido, simulando o logo do Google Play).

**Coluna direita** — `div.relative h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px]`

> ⚠️ No original o `mockup.png` **não** é usado no hero (ele aparece só no CTA do app). O hero exibe um **card de app simulado em HTML/CSS**. Reproduza o card simulado:

- **Card "Renda Mensal"** (desktop only):
  `hidden lg:block absolute top-10 -right-10 xl:right-10 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl w-64 shadow-xl animate-fade-in` + `style="animation-delay:.2s"`
  - Cabeçalho: `flex items-center justify-between mb-3` → `span.text-sm text-white/80` "Renda Mensal" + ícone `TrendingUp` verde-água
  - Valor: `text-2xl font-bold` → `R$ 4.250,00`
  - Variação: `text-xs text-[#a9c8c6] mt-1` → `+18% vs mês anterior`
- **Card "Check-in Realizado"**:
  `hidden lg:block absolute bottom-20 -left-10 xl:left-10 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl w-56 shadow-xl animate-fade-in` + `animation-delay:.4s`
  - `flex items-center gap-3 mb-2` → círculo `w-8 h-8 rounded-full bg-green-500/20 text-green-400` com `Check`; textos `text-sm font-semibold` "Check-in Realizado" e `text-xs text-white/60` "Apt 304 • Agora"
- **Card do app (centro)**:
  `absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm`
  - Painel: `bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl`
  - Header: `flex items-center justify-between mb-6` → esquerda: `w-10 h-10 bg-[#e86f4b] rounded-full flex items-center justify-center font-bold text-lg` com a letra **W**; textos `font-semibold` "Welhome App" e `text-xs text-white/60` "Painel do Proprietário"
  - Badge: `px-2 py-1 rounded bg-[#a9c8c6]/20 text-[#a9c8c6] text-xs font-medium` → `Online`
  - Corpo `space-y-3`: `h-2 bg-white/10 rounded-full w-3/4`, `h-2 bg-white/10 rounded-full w-1/2`, e `h-24 bg-white/5 rounded-xl mt-4 border border-white/5 flex items-center justify-center` com `span.text-white/40 text-sm` "Visualização de Reservas"

Mobile: a coluna direita continua visível (`block`), os dois cards flutuantes somem (`hidden lg:block`) e o card do app fica com a largura da coluna (295px em 390px de viewport).

### 4.3 `About` — "Sobre Nós" (`#about`)

```html
<section id="about" class="container relative mx-auto px-6 py-24">
  <div class="relative z-10 max-w-4xl mx-auto text-center mb-16">
    <h2 class="text-4xl md:text-6xl font-bold text-[#142733] mb-8 leading-tight">Sobre <span class="relative inline-block"><span class="text-[#e86f4b]">Nós</span><svg underline/></span></h2>
    <div class="space-y-6 text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
      <p>…</p><p>…</p>
    </div>
  </div>

  <!-- mobile/tablet: grade de 6 logos -->
  <div class="lg:hidden relative z-10 max-w-5xl mx-auto">
    <div class="flex flex-wrap justify-center items-center gap-6">
      <!-- 6x: <div class="w-16 h-16 animate-float" style="animation-delay:Ns"><img class="w-full h-full object-contain rounded-2xl shadow-xl border border-slate-100 bg-white p-2 hover:scale-110 transition-transform duration-300" /></div> -->
    </div>
  </div>

  <!-- desktop: logos absolutos flutuando ao redor do texto -->
  <div class="hidden w-full max-w-7xl absolute top-0 bottom-0 left-0 right-0 h-full mx-auto lg:block">
    <!-- ver posições abaixo -->
  </div>
</section>
```

Texto exato dos parágrafos:
1. `Na Welhome, unimos estilo e tecnologia para redefinir a gestão de aluguéis por temporada. Diga adeus à burocracia e olá para a elegância contemporânea e lucros maximizados.`
2. `Nossas soluções inovadoras misturam funcionalidade e automação, transformando seu espaço para refletir o viver moderno.`

SVG do sublinhado (após "Nós"):
```html
<svg class="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0,7 Q25,3 50,7 T100,7" stroke="#e86f4b" stroke-width="3" fill="none" stroke-linecap="round" />
</svg>
```

Logos dos parceiros — `PartnerLogos`:
- Assets: `/sobre/booking.png`, `expedia.png`, `airbnb.png`, `vrbo.png`, `google.png`, `welhome.png` (arquivos 96×96; renderizados 64px no mobile e 80–96px no desktop).
- Classe comum da imagem: `w-full h-full object-contain rounded-2xl shadow-xl border border-slate-100 bg-white p-2 hover:scale-110 transition-transform duration-300`
- `alt`: `Booking.com`, `Expedia`, `Airbnb`, `VRBO`, `Google`, `Welhome`.

Posições no desktop (container `absolute inset` dentro de `#about`), todas com `w-20 lg:w-24 h-20 lg:h-24 animate-float`:

| Logo | Classes de posição | `animation-delay` |
|---|---|---|
| booking | `absolute top-16 left-32` | `0s` |
| airbnb | `absolute top-56 -translate-y-1/2 left-12` | `2s` |
| google | `absolute bottom-12 left-40` | `4s` |
| expedia | `absolute top-16 right-32` | `1s` |
| vrbo | `absolute top-56 -translate-y-1/2 right-12` | `3s` |
| welhome | `absolute bottom-12 right-40` | `5s` |

No mobile a ordem do array é booking, expedia, airbnb, vrbo, google, welhome com delays `0s,1s,2s,3s,4s,5s`.

### 4.4 `WhyWelhome` — "Por que escolher a Welhome?"

```html
<section class="w-full mx-auto">   <!-- padding: 72px 32px no desktop -->
  <div class="text-center mx-auto" style="max-width: clamp(280px, 90%, 600px);">
    <h2 class="font-bold text-[#142733]" style="font-size: clamp(1.75rem, 5vw, 3rem); margin-bottom: clamp(1rem, 3vw, 1.5rem); line-height: 1.2;">
      Por que escolher a <span class="relative inline-block"><span class="text-[#e86f4b]">Welhome</span><svg elipse/></span>?
    </h2>
    <p class="text-slate-600" style="font-size: clamp(0.95rem, 2.5vw, 1.125rem);">Tecnologia avançada e toque humano para maximizar seus resultados.</p>
  </div>

  <!-- 3 linhas alternadas -->
  <div class="w-full flex flex-col lg:flex-row items-center" style="gap: clamp(2rem, 5vw, 3rem);"> ... </div>
</section>
```

SVG da elipse (após "Welhome"):
```html
<svg class="absolute -inset-2" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
  <ellipse cx="100" cy="30" rx="95" ry="28" stroke="#e86f4b" stroke-width="3" fill="none" opacity="0.3" />
</svg>
```

Cada linha = **2 colunas 50/50**: um **card de dados branco** e o **texto**. A ordem visual alterna usando `order-*`:

| Linha | Card | Coluna do card | Coluna do texto |
|---|---|---|---|
| 1 | Rendimento (barras) | `w-full lg:w-1/2 order-2 lg:order-1` | `w-full lg:w-1/2 order-1 lg:order-2` |
| 2 | Anúncio (foto da casa) | `order-1 lg:order-2` (à direita no desktop) | `order-2 lg:order-1` |
| 3 | Calendário/ocupação | `order-2 lg:order-1` | `order-1 lg:order-2` |

> O padrão de texto é sempre: **label coral** (`text-[#e86f4b] font-bold tracking-widest uppercase`, `clamp(.7rem,2vw,.875rem)`) → **H3** (`font-bold text-[#142733]`, `clamp(1.5rem,4vw,2.25rem)`) → **parágrafo** (`text-slate-600 leading-relaxed`, `clamp(.95rem,2.5vw,1.125rem)`, com `<strong class="text-[#142733]">` nas palavras-chave) → (linha 1) **lista de bullets**.
> Coluna de texto: `w-full lg:w-1/2 flex flex-col` + `gap: clamp(1rem, 3vw, 1.5rem)`.

**Card de dados (base comum)**:
```html
<div class="bg-white rounded-3xl shadow-2xl border border-slate-100 relative overflow-hidden" style="padding: clamp(1rem, 4vw, 1.5rem);">
  <div class="absolute top-0 right-0 w-32 h-32 bg-[#e86f4b]/5 rounded-full blur-3xl"></div>
  ...
</div>
```

**(1) Card "Rendimento do proprietário"**
- Header `mb-6 flex justify-between items-end`:
  - `div` → `div.text-sm text-slate-500 mb-1` "Rendimento do proprietário"; `div.font-bold text-[#142733]` com `font-size: clamp(1.5rem,4vw,1.875rem)` → `R$ 34.182`
  - `div.text-green-500 text-sm font-medium flex items-center` + ícone `TrendingUp` → `+12%`
- Gráfico: `div.h-48 flex items-end justify-between gap-2 mb-6 px-2` com 8 barras
  - Barra: `w-full bg-gradient-to-t from-[#a9c8c6]/20 to-[#a9c8c6] rounded-t-lg relative group` + `height` inline
  - Tooltip: `absolute -top-8 left-1/2 -translate-x-1/2 bg-[#142733] text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity`
  - Alturas e valores: `40% R$ 4000`, `65% R$ 6500`, `45% R$ 4500`, `85% R$ 8000`, `55% R$ 5500`, `95% R$ 9000`, `70% R$ 7000`, `80% R$ 8500`
- Rodapé do card: `MIN. R$ 370`, `BASE R$ 500`, `MÁX. R$ 750` (três colunas, `text-[10px]`/`text-xs`, `text-slate-500`, valores em destaque)

**(2) Card "Anúncio"** (foto da casa / listing)
- Imagem de capa com `rounded-2xl overflow-hidden` + overlay; conteúdo sobreposto:
  - rating `4.98` com estrela coral, título `Casa em Paraty`, preço `R$ 789` + `noite`, botão pill `Reservar`
- No clone, sem asset de foto no site: usar **imagem de casa de banco gratuito** (ex.: Unsplash) ou um `div` com gradiente + `img` placeholder. Documentar como único asset ausente.

**(3) Card "Calendário de Ocupação"**
- Título `Calendário de Ocupação` (`font-semibold text-[#142733]`)
- Grade de dias com 2 reservas destacadas: bloco "JD — R$ 1.250" e "AS — R$ 890" (pill/realce `bg-[#142733] text-white` / `bg-[#a9c8c6]/30`)
- Rodapé em 2 métricas: `TARIFA MÉDIA` → `R$ 574,80` e `RENDIMENTO` → `R$ 6.785,00` (label `text-[10px] uppercase tracking-wide text-slate-500`, valor `font-bold text-[#142733]`)

Textos exatos dos 3 blocos:

1. label `INTELIGÊNCIA E DADOS` · título `Precificação dinâmica`
   > `Nossa tecnologia de precificação ajusta o preço do seu imóvel com base em demanda, sazonalidade e região, para garantir o melhor retorno para o seu imóvel.` (a palavra **precificação** em `strong text-[#142733]`)
   - Bullets (ícone em `w-6 h-6 rounded-full bg-[#a9c8c6]/20` + `Check`):
     `Análise de concorrência em tempo real` · `Ajustes automáticos de tarifas` · `Maximização da taxa de ocupação`
2. label `MAIS VISIBILIDADE` · título `Anúncios e fotos profissionais`
   > `Nós cuidamos das fotos de alta qualidade e da descrição otimizada do seu imóvel, garantindo que ele se destaque nas principais plataformas como Airbnb, Booking, VRBO, e Google.`
3. label `TRANSPARÊNCIA` · título `Controle total e transparência`
   > `Acesse relatórios em tempo real sobre a ocupação, a rentabilidade e o desempenho do seu imóvel através do nosso painel exclusivo.`

### 4.5 `Solutions` — `#features`

```html
<section id="features" class="bg-white py-24 md:px-6">
  <div class="container mx-auto w-full max-w-4xl">
    <div class="text-center mb-20">
      <h2 class="font-bold text-[#142733]" style="font-size: clamp(2rem, 5vw, 3.5rem); margin-bottom: clamp(1rem,3vw,1.5rem); line-height: 1.2;">
        Todas as nossas <span class="relative inline-block"><span class="text-[#e86f4b]">soluções</span><svg underline/></span> para simplificar a gestão
      </h2>
      <p class="text-slate-600 max-w-3xl mx-auto" style="font-size: clamp(1rem,2.5vw,1.25rem);">
        Nossa gestão cuida de cada detalhe para que você tenha
        <span class="font-semibold text-[#e86f4b]">rentabilidade</span>,
        <span class="font-semibold text-[#e86f4b]">transparência</span> e
        <span class="font-semibold text-[#e86f4b]">tranquilidade</span>.
      </p>
    </div>

    <div class="w-full max-w-7xl p-24 mx-auto grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-2 lg:gap-4 xl:gap-4">
      <!-- 6 cards -->
    </div>
  </div>
</section>
```

⚠️ **Bug do original (não replicar):** `p-24` (96px) no grid + `grid-cols-1` no mobile → cards de **119px** de largura em 390px de viewport. No clone use `p-0 md:p-24` (ou `px-4 py-0 md:p-24`) para que no mobile os cards ocupem a largura toda. Ver §7.

Card base:
```html
<div class="rounded-lg border text-card-foreground shadow-sm bg-[#142733] border-none hover:bg-[#1f3140] transition-all duration-300 group hover:shadow-2xl" style="padding: …">
  <div class="bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white/20 transition-colors" style="width: …; height: …">
    <Icon class="text-[#e86f4b]" />
  </div>
  <h3 class="font-bold text-white" style="font-size: …">…</h3>
  <p class="text-slate-300 leading-relaxed" style="font-size: …">…</p>
</div>
```

| # | Ícone (lucide) | Título | Grid | Padding / ícone / H3 / P |
|---|---|---|---|---|
| 1 | `Tag` | Precificação inteligente | `md:col-span-2` | `clamp(2rem,5vw,3.5rem)` / `clamp(4rem,10vw,6rem)` / `clamp(1.5rem,3.5vw,2rem)` / `clamp(1rem,2.5vw,1.25rem)` |
| 2 | `DollarSign` | Repasses rápidos e sem surpresas | `md:col-span-2` | `clamp(1.5rem,4vw,2.5rem)` / `clamp(3.5rem,8vw,5rem)` / `clamp(1.25rem,3vw,1.75rem)` / `clamp(.95rem,2vw,1.125rem)` |
| 3 | `TrendingUp` | Divulgação estratégica | `md:col-span-2` | idem #2 |
| 4 | `SquareCheckBig` | Segurança e confiança | `md:col-span-2 lg:col-span-3` | idem #2 |
| 5 | `MessageCircle` | Atendimento digital | `md:col-span-2 lg:col-span-3` | idem #2 |
| 6 | `LayoutDashboard` | Portal do proprietário | `md:col-span-2 lg:col-span-6` | idem #2 |

Ícone: coral `#e86f4b`, `size` ~32px nos cards 1–3 e ~24–28px nos demais (o wrapper tem tamanho fixo via clamp). Espaçamento: `mb-8` (card 1) / `mb-6` (demais); H3 `mb-5` / `mb-4`.

Textos exatos (com os destaques em `<strong class="text-[#e86f4b]">`):

1. `Precificação inteligente` — `Ajustamos automaticamente os valores das diárias conforme demanda, sazonalidade e região.`
2. `Repasses rápidos e sem surpresas` — `Pagamos você em até 5 dias úteis após o repasse das plataformas. **Rápido, transparente e sem burocracia.**`
3. `Divulgação estratégica` — `Você ganha **fotos profissionais** do seu imóvel, **descrições otimizadas** e presença nas principais plataformas, seu imóvel com **máxima visibilidade**. (Airbnb, booking, vrbo e outros)`
4. `Segurança e confiança` — `Priorizamos a proteção do seu patrimônio, oferecendo um **serviço transparente e profissional**.`
5. `Atendimento digital` — `Nossa equipe cuida de toda a **comunicação com os hóspedes**, para que você não precise lidar com a **sobrecarga administrativa**.`
6. `Portal do proprietário` — `Acompanhe **resultados, reservas, sincronização do calendário** e **ganhos em tempo real** pelo painel exclusivo do proprietário.`

### 4.6 `Testimonials`

```html
<section class="bg-white py-24 px-6 overflow-hidden">
  <div class="container mx-auto max-w-7xl mb-16">
    <div class="text-center">
      <div class="text-sm font-semibold text-[#e86f4b] uppercase tracking-wide mb-4">
        Proprietários que já transformaram seus imóveis com a nossa gestão
      </div>
      <h2 class="text-4xl md:text-5xl font-bold text-[#142733] mb-4">
        Resultados que inspiram <span class="relative inline-block"><span class="text-[#e86f4b]">confiança</span><svg underline/></span>
      </h2>
    </div>
  </div>

  <div class="relative overflow-hidden">              <!-- wrapper de recorte -->
    <div class="flex gap-4 animate-scroll-right">      <!-- trilha -->
      <!-- cards duplicados -->
    </div>
  </div>
</section>
```

- A trilha contém os 3 depoimentos **repetidos** até cobrir 2× a largura da tela (o original repete 8× o trio, ou seja ~24 cards) e anima `translateX(0 → -50%)` em 30s linear infinito. Pausa no hover.
- Gap: `gap-4`.
- Cursor: o site não arrasta; é autoplay puro. (Opcional: implementar drag/scroll manual como melhoria.)

Card de depoimento:
```html
<div class="border text-card-foreground flex-shrink-0 w-[240px] sm:w-[280px] md:w-[320px] lg:w-[350px] bg-white border-none shadow-lg p-4 rounded-2xl">
  <div class="flex gap-1 mb-2"><!-- 5x Star preenchida, coral --></div>
  <p class="text-sm text-slate-700 leading-relaxed mb-4">"…"</p>
  <div class="flex items-center gap-2.5">
    <div class="w-9 h-9 rounded-full bg-[#142733] flex items-center justify-center text-white font-bold text-sm">A</div>
    <div>
      <div class="font-bold text-[#142733] text-sm">Andréa</div>
      <div class="text-xs text-slate-500">Imóvel em São Paulo (SP)</div>
    </div>
  </div>
</div>
```

Estrelas: `Star` do lucide, `fill-[#e86f4b] text-[#e86f4b]`, `h-4 w-4`.

Depoimentos exatos:

| Inicial | Nome | Local | Texto |
|---|---|---|---|
| A | Andréa | `Imóvel em São Paulo (SP)` | `Conheci a welhome através de um contato da empresa me convidando para fazer uma experiência. Minhas locações aumentaram mais do que o dobro do que eu sempre aluguei. Comparando estes 3 anos, hoje fico muito poucos dias com o Studio sem locar` |
| M | Manoel | `Imóvel em Ubatuba (SP)` | `Cheguei a alugar em épocas que eu nem alugava antes. Tudo o que é combinado, é cumprido. Indico pra quem quiser entrar na welhome: podem ficar tranquilos. Sempre que precisamos, os atendentes estão prontos para ajudar.` |
| A | Alberto | `Imóvel em Indaiatuba (SP)` | `Antes eu alugava minha propriedade por outro aplicativo, mas tinha muita dificuldade de comunicação. A equipe da welhome, sempre dá retorno, está divulgando o imóvel e buscando ocupação constante. Estou contente com a welhome` |

Todas as aspas são literais (`"`), como no original.

### 4.7 `AppCTA` — `#app`

```html
<section id="app" class="container mx-auto px-4 md:px-6 py-12 md:py-20">
  <div class="bg-[#142733] rounded-2xl md:rounded-[2.5rem] p-6 md:p-8 lg:p-16 lg:h-[640px] relative overflow-hidden shadow-2xl">
    <!-- blobs decorativos (mesmo padrão do hero) -->
    <div class="relative z-10">
      <div class="flex flex-col lg:flex-row items-center">
        <div class="w-full lg:w-2/3 p-6 space-y-6 md:space-y-8 lg:mt-10 xl:mt-20">
          <h2 class="text-2xl sm:text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight">
            Pronto para simplificar sua rotina? Baixe nosso app agora!
          </h2>
          <div class="flex justify-start flex-wrap gap-2 sm:gap-3 md:gap-4">
            <a href="#" class="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#142733] px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-semibold transition-colors shadow-lg"><Apple/>App store</a>
            <a href="#" class="…"><Play/>Google play</a>
          </div>
        </div>
        <div class="hidden lg:block w-full lg:w-1/3 flex justify-center lg:justify-end">
          <img src="/mockup.png" alt="Welhome App Mockup"
               class="w-44 lg:w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-96 drop-shadow-2xl lg:absolute lg:top-[250px] lg:-translate-y-1" />
        </div>
      </div>
    </div>
  </div>
</section>
```

- Texto dos botões: exatamente `App store` e `Google play` (minúsculo no segundo word, como no original).
- O mockup (`mockup.png`, 384×691 renderizado no desktop) é **absoluto**, `top: 250px` + `-translate-y-1`, ancorado à direita, e **transborda** o painel de 640px (efeito de "celular saindo da caixa").
- No mobile o mockup é ocultado (`hidden lg:block`) — o painel fica só com texto + badges. O original **não** mostra o celular nessa seção no mobile.

### 4.8 `Footer`

```html
<footer class="bg-white border-t border-slate-100 py-16 px-6">
  <div class="container mx-auto max-w-7xl">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
      <div class="lg:col-span-2"> …marca… </div>
      <div> Produto </div>
      <div> Soluções </div>
      <div> Suporte </div>
    </div>
    <div class="border-t border-slate-100 pt-8 …"> …copyright… </div>
  </div>
</footer>
```

Coluna da marca:
- `<img src="/logo-welhome-open-window.png" alt="Welhome" class="h-8 mb-6" />`
- `p.text-slate-600 leading-relaxed mb-6 max-w-sm` → `Welhome é a sua plataforma de gestão inteligente para aluguéis por temporada. Transforme seu imóvel em uma fonte de renda passiva.`
- Sociais: `div.flex gap-4 mb-8`, cada `<a class="w-10 h-10 rounded-full bg-slate-100 hover:bg-[#e86f4b] text-slate-600 hover:text-white flex items-center justify-center transition-colors" aria-label="…">` com ícones `Instagram`, `Twitter`, `LinkedIn`, `Facebook`.
- Badges: `div.flex flex-col sm:flex-row gap-3`, cada `<a class="inline-flex items-center gap-2 bg-[#142733] hover:bg-[#1f3a4a] text-white px-4 py-2.5 rounded-lg transition-colors">` + texto em 2 linhas (`text-[10px] leading-none` "Download on the" / `text-sm font-semibold` "App Store"; e "GET IT ON" / "Google Play").

Colunas de links:
- Título: `h3.font-bold text-[#142733] mb-4` → `Produto`, `Soluções`, `Suporte`
- Lista: `ul.space-y-3`; link: `text-slate-600 hover:text-[#e86f4b] transition-colors`
- `Produto`: Recursos, Integrações, Preços, Segurança
- `Soluções`: Gestão de Imóveis, Marketing, Precificação, Atendimento
- `Suporte`: Central de Ajuda, Tutoriais em Vídeo, Status, API

Barra inferior:
- Esquerda: `© 2026 Welhome Inc. Todos os direitos reservados.` (`text-sm text-slate-500`)
- Direita: `Privacidade` · `Termos` · `Cookies` (mesma classe de link, `text-sm`)
- Layout: `flex flex-col md:flex-row items-center justify-between gap-4`

---

## 5. Assets

Já baixados para esta pasta (mesmos caminhos usados no `public/`):

| Arquivo | Dimensões | Onde é usado |
|---|---|---|
| `logo-welhome-open-window.png` | 1001×129 | Navbar (`h-8 md:h-10`) e footer (`h-8`) |
| `mockup.png` | 1563×2813 | CTA do app (celular) |
| `sobre/booking.png` | 96×96 | Logos parceiros |
| `sobre/expedia.png` | 96×96 | idem |
| `sobre/airbnb.png` | 96×96 | idem |
| `sobre/vrbo.png` | 96×96 | idem |
| `sobre/google.png` | 96×96 | idem |
| `sobre/welhome.png` | 96×96 | idem |

**Favicon — quebrado no original:** o `<link rel="icon">` aponta para `/lovable-uploads/424ec386-5422-4aa6-9faa-d139b6abddf2.png`, que responde **404**. No clone, gere o favicon a partir do logo (`logo-welhome-open-window.png`) ou de um recorte do "W" coral, salvo como `public/favicon.png`.

**Asset ausente no original:** a foto da casa no card "Casa em Paraty" (linha 2 de "Por que escolher") não é um `<img>` real — é um bloco com gradiente/placeholder. Usar uma foto de casa (Unsplash/Pexels) ou manter o gradiente.

`<head>` completo esperado:
```html
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>Welhome - Gestão Inteligente de Imóveis</title>
<meta name="description" content="Gestão inteligente de imóveis para Airbnb e Booking" />
<meta name="author" content="Welhome" />
<meta name="theme-color" content="#142733" />
<link rel="icon" href="/favicon.png" type="image/png" />
```
> O original usa `maximum-scale=1.0, user-scalable=no` — **não copie** (prejudica acessibilidade).

---

## 6. Responsividade — comportamento por breakpoint

| Elemento | < 768px | ≥ 768px | ≥ 1024px |
|---|---|---|---|
| Nav | altura 64, logo 32, hamburger, sem links/Entrar | altura 80, links visíveis, Entrar visível, sem hamburger | igual |
| Hero | 1 coluna; H1 30px; CTAs empilhados; painel `rounded-3xl p-6`; cards flutuantes ocultos | H1 48px; CTAs lado a lado | 2 colunas; H1 60–72px; painel `rounded-[2rem] p-12`; cards flutuantes visíveis |
| Sobre | texto central; 6 logos em grade 3×2 (64px) | idem | logos absolutos nas laterais (96px), flutuando |
| Por que escolher | linhas empilhadas (card acima ou abaixo do texto conforme `order`) | idem | 2 colunas 50/50 alternadas |
| Soluções | 1 coluna (corrigir o `p-24`) | grid 4 colunas, cards `col-span-2` | grid 6 colunas com `col-span-3/6` |
| Depoimentos | cards 240px, marquee | 280–320px | 350px |
| CTA app | painel `rounded-2xl p-6`; H2 24px; sem celular | H2 48px | painel 640px de altura; H2 72px; celular visível e transbordando |
| Footer | 1 coluna | 2 colunas | 5 colunas (marca ocupa 2) |

---

## 7. Divergências/bugs do original (documentar e corrigir no clone)

1. **Soluções no mobile**: `p-24` no grid → cards de 119px. Corrigir com `p-0 md:p-24`.
2. **Seção vazia** ao final (`section` sem id, classe e conteúdo) — remover.
3. **Cards de prova social no hero** são 4 círculos cinza genéricos (sem rostos) — trocar por avatares reais se houver.
4. **Cards de "Soluções"** têm `text-card-foreground` (variável) num card escuro; o texto real é forçado por `text-white`/`slate-300`. Manter, mas é redundância.
5. **`lang="en"`** em página pt-BR → usar `pt-BR`.
6. **`user-scalable=no`** → remover.
7. **Sem `aria-label` no hamburger** (só `aria-haspopup`) → adicionar `aria-label="Abrir menu"`.
8. **Links do footer** todos `href="#"` → apontar para rotas reais quando existirem ou usar `button`.
9. **Marquee** duplica 8× o trio de depoimentos no DOM (peso/repetição para leitores de tela) → no clone, marcar as duplicatas com `aria-hidden="true"` e manter só 3 cards acessíveis.
10. **`pt-16` no hero + nav fixa de 64px** encosta exatamente (sem folga) no mobile. Aceitável, mas `pt-20` no mobile melhora o respiro.
11. **Favicon 404** no site original → gerar um a partir do logo no clone.

---

## 8. Plano de implementação (ordem sugerida)

1. **Base**: Vite + TS + Tailwind + shadcn; copiar tokens HSL para `index.css`; importar Rethink Sans; adicionar keyframes/animações.
2. **Assets**: copiar `logo-welhome-open-window.png`, `mockup.png` e `sobre/*` para `public/`; baixar favicon.
3. **`Navbar`**: fixa, blur, links com scroll suave, Sheet mobile.
4. **`Hero`**: painel escuro + blobs + 2 colunas + prova social + H1 + CTAs + badges + card de app simulado + 2 cards flutuantes.
5. **`About`**: H2 com sublinhado SVG + 2 parágrafos + logos (grade mobile / absolutos desktop).
6. **`WhyWelhome`**: cabeçalho com elipse + 3 linhas alternadas (card de barras, card de anúncio, card de calendário).
7. **`Solutions`**: cabeçalho + grid 6 colunas + 6 cards escuros com ícones lucide.
8. **`Testimonials`**: cabeçalho + marquee infinito com 3 depoimentos.
9. **`AppCTA`**: painel escuro + H2 + badges + mockup absoluto.
10. **`Footer`**: 4 colunas + sociais + badges + barra inferior.
11. **Polimento**: hover states, `scroll-mt-24` nas seções com id (para a navbar não cobrir o título), `prefers-reduced-motion`, foco visível.

Detalhe importante: como a navbar é `fixed`, adicione `scroll-mt-20 md:scroll-mt-24` em `#about`, `#features` e `#app` para o scroll suave parar no lugar certo.

---

## 9. Critérios de aceite (checklist visual)

Comparar lado a lado com `_reference-desktop.png` e `_reference-mobile.png`:

- [ ] Fonte Rethink Sans aplicada (título do H1 sem serifa geométrica, "gestão" com o "g" de laço aberto).
- [ ] Navbar translúcida (blur visível ao rolar sobre o painel escuro) e altura 64/80.
- [ ] Hero: painel `#142733` com cantos 24px (mobile) / 32px (desktop) e margem lateral de 16/24px.
- [ ] Blob coral no canto superior direito e blob verde-água no inferior esquerdo, ambos difusos.
- [ ] H1 com "na Palma da Mão" coral.
- [ ] Card de app simulado centralizado, com badge "Online" verde-água.
- [ ] Cards "Renda Mensal" e "Check-in Realizado" apenas no desktop.
- [ ] Sublinhado desenhado sob "Nós", "soluções" e "confiança"; elipse sob "Welhome".
- [ ] Logos de parceiros flutuando com delays diferentes (movimento não sincronizado).
- [ ] Gráfico de barras verde-água com 8 barras e tooltip no hover.
- [ ] 6 cards escuros: 1 grande (2/6) + 2 (2/6) + 2 (3/6) + 1 largo (6/6) no desktop.
- [ ] Hover dos cards escuros muda para `#1f3140` + sombra 2xl.
- [ ] Marquee dos depoimentos contínuo, sem "salto" visível, pausa no hover.
- [ ] CTA do app com celular transbordando a borda inferior direita no desktop.
- [ ] Footer com 4 colunas de conteúdo, ícones sociais em círculo e hover coral.
- [ ] Mobile: nenhum overflow horizontal; cards de soluções com largura total.
- [ ] Nenhum texto cortado em 390px (especialmente H1 e H2 do CTA).

---

## 10. Referências

- Site: https://ihmoveis.netlify.app/
- Screenshots: `_reference-desktop.png`, `_reference-mobile.png`
- Fonte: https://fonts.google.com/specimen/Rethink+Sans
- Ícones: https://lucide.dev/icons/ (tag, dollar-sign, trending-up, square-check-big, message-circle, layout-dashboard, star, check, menu, apple, play, instagram, twitter, linkedin, facebook, arrow-right)
