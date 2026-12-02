# Landing Page IH Móveis

<img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
<img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="Typescript" />
<img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
<img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
<img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />

<br>

> Landing page institucional e comercial da **IH Móveis**, plataforma de gestão de imóveis para aluguel por temporada, com integrações aos principais canais de reserva (Airbnb, Booking, Expedia, Vrbo, Google).

### 📌 Resumo Executivo

Aplicação SPA (Single Page Application) construída com **React + TypeScript** sobre o **Vite**, com foco em performance, responsividade e animações fluidas. A interface é composta por seções modulares e reutilizáveis, além de páginas internas de produto (preços, integrações, segurança, suporte, etc.) com roteamento leve baseado na History API.

> [!IMPORTANT]
> O roteamento é feito manualmente em `src/App.tsx` (sem React Router). Ao criar uma nova página, registre a rota no `ROUTE_MAP` e no tipo `PageRoute`.

<details>
<summary>🛠️ Padrão Arquitetural Implementado (Clique para expandir)</summary>

O projeto é organizado por responsabilidade de componentes:
1. **Layout:** Estrutura global da página (Navbar, Footer, containers de seção).
2. **Sections:** Blocos de conteúdo da home (Hero, About, Solutions, Testimonials, etc.).
3. **Shared:** Componentes reutilizáveis e utilitários visuais (Reveal, SectionHeading, StoreBadge, PartnerLogos).
4. **Pages:** Páginas internas de produto, renderizadas conforme a rota ativa.
</details>

<details>
<summary>📂 Estrutura de Diretórios</summary>

```text
src/
├── App.tsx            # Roteamento (History API) e composição das páginas
├── main.tsx           # Ponto de entrada da aplicação
├── index.css          # Estilos globais e diretivas do Tailwind
├── components/
│   ├── layout/        # Navbar, Footer, SectionContainer
│   ├── sections/      # Hero, About, TrustedManager, WhyIHMoveis, Solutions, Testimonials, AppCTA
│   └── shared/        # Reveal, SectionHeading, StoreBadge, PartnerLogos
└── pages/             # Integrações, Preços, Segurança, Gestão, Marketing, Atendimento,
                       # Central de Ajuda, Tutoriais, Status, API Docs
public/
└── sobre/             # Logos, ícones e imagens de parceiros
```
</details>

<details>
<summary>🧭 Rotas Disponíveis</summary>

| Rota | Página |
|------|--------|
| `/` | Home |
| `/integracoes` | Integrações |
| `/precos` | Preços |
| `/seguranca` | Segurança |
| `/gestao-de-imoveis` | Gestão de Imóveis |
| `/marketing` | Marketing |
| `/atendimento` | Atendimento |
| `/central-de-ajuda` | Central de Ajuda |
| `/tutoriais` | Tutoriais |
| `/status` | Status |
| `/api` | Documentação da API |
</details>

## 💻 Pré-requisitos

Antes de começar, verifique se você atendeu aos seguintes requisitos:

- Instalou a versão LTS mais recente do `<Node.js>`
- Possui o gerenciador de pacotes `<pnpm>` instalado (`npm i -g pnpm`)
- Tem conhecimento básico em `<React>`, `<TypeScript>` e `<Tailwind CSS>`

## 🚀 Instalando a Landing Page IH Móveis

Para instalar o projeto, siga estas etapas:

```bash
git clone https://github.com/Cloves-Neto/landingpage-ihmoveis.git
cd landingpage-ihmoveis
pnpm install
```

## ☕ Usando a Landing Page IH Móveis

Execute o servidor de desenvolvimento com *hot reload* do Vite:

```bash
pnpm dev
```

> [!TIP]
> A aplicação estará disponível em `http://localhost:5173`.

Para gerar o build de produção e pré-visualizá-lo:

```bash
pnpm build
pnpm preview
```

---

## 🔄 Atualizações e Roadmap

**Versão Atual:** `1.0.0`

> [!TIP]
> Este projeto está em desenvolvimento ativo. Confira as implementações em andamento abaixo.

### 🚧 Próximas Features (Em Progresso)
- [ ] Otimização de SEO (meta tags, Open Graph e sitemap).
- [ ] Integração de formulários de contato.
- [ ] Deploy contínuo (CI/CD).

---

## 👨‍💻 Desenvolvedor

<a href="https://github.com/Cloves-Neto">
 <img style="border-radius: 50%;" src="https://github.com/Cloves-Neto.png" width="100px;" alt="Cloves Neto"/>
</a>

**Cloves Neto**

[![Portfólio](https://img.shields.io/badge/Portfólio-devneto.com.br-000000?style=for-the-badge&logo=google-chrome&logoColor=white)](https://devneto.com.br)<br>
[![E-mail](https://img.shields.io/badge/E--mail-cvr.neto20%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:cvr.neto20@gmail.com)<br>
[![WhatsApp](https://img.shields.io/badge/WhatsApp-(11)967338685-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/5511967338685)
