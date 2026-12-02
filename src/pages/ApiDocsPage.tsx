import { useState } from 'react'
import {
  ArrowLeft,
  Check,
  Code2,
  Copy,
  Play,
  Terminal,
} from 'lucide-react'
import { SectionContainer } from '../components/layout/SectionContainer'
import { Reveal } from '../components/shared/Reveal'

type CodeLang = 'curl' | 'node' | 'php' | 'python'

interface ApiEndpointDoc {
  id: string
  group: string
  title: string
  method: 'GET' | 'POST'
  path: string
  summary: string
  article: string
  params: { name: string; type: string; required: boolean; desc: string }[]
  snippets: Record<CodeLang, string>
  sampleResponse: string
}

const API_DOCS: ApiEndpointDoc[] = [
  {
    id: 'auth',
    group: 'Primeiros Passos',
    title: 'Autenticação via Bearer Token',
    method: 'POST',
    path: 'https://api.ihmoveis.com.br/v1/auth/token',
    summary: 'Gere um token de acesso seguro para autenticar suas requisições na API da Ihmóveis.',
    article:
      'Todas as chamadas à API da Ihmóveis utilizam autenticação Bearer Token sobre HTTPS. Recomendamos armazenar sua chave de API em variáveis de ambiente e rotacionar periodicamente pelo painel do proprietário.',
    params: [
      { name: 'client_id', type: 'string', required: true, desc: 'Identificador da sua integração' },
      { name: 'client_secret', type: 'string', required: true, desc: 'Chave secreta gerada no portal' },
    ],
    snippets: {
      curl: `curl -X POST "https://api.ihmoveis.com.br/v1/auth/token" \\
  -H "Content-Type: application/json" \\
  -d '{"client_id":"ih_live_9821","client_secret":"sk_live_xxxxx"}'`,
      node: `const res = await fetch("https://api.ihmoveis.com.br/v1/auth/token", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    client_id: process.env.IHMOVEIS_CLIENT_ID,
    client_secret: process.env.IHMOVEIS_CLIENT_SECRET,
  }),
});
const data = await res.json();
console.log(data.access_token);`,
      php: `<?php
$ch = curl_init("https://api.ihmoveis.com.br/v1/auth/token");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ["Content-Type: application/json"]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
  "client_id" => getenv("IHMOVEIS_CLIENT_ID"),
  "client_secret" => getenv("IHMOVEIS_CLIENT_SECRET"),
]));
$response = curl_exec($ch);
echo $response;`,
      python: `import os, requests

res = requests.post(
    "https://api.ihmoveis.com.br/v1/auth/token",
    json={
        "client_id": os.environ["IHMOVEIS_CLIENT_ID"],
        "client_secret": os.environ["IHMOVEIS_CLIENT_SECRET"],
    },
)
print(res.json()["access_token"])`,
    },
    sampleResponse: `{
  "token_type": "Bearer",
  "access_token": "ih_tok_7f8a92c1e4b30d99",
  "expires_in": 3600
}`,
  },
  {
    id: 'properties',
    group: 'Imóveis',
    title: 'Listar Imóveis do Proprietário',
    method: 'GET',
    path: 'https://api.ihmoveis.com.br/v1/properties',
    summary: 'Retorna todos os imóveis cadastrados com tarifa atual, status e canais sincronizados.',
    article:
      'Use este endpoint para sincronizar seu portfólio de imóveis com ERPs, sistemas contábeis ou dashboards próprios. Os dados retornam sempre a tarifa otimizada em tempo real e a lista de canais ativos.',
    params: [
      { name: 'status', type: 'string', required: false, desc: 'Filtrar por active ou paused' },
      { name: 'limit', type: 'number', required: false, desc: 'Quantidade máxima por página (padrão: 20)' },
    ],
    snippets: {
      curl: `curl -X GET "https://api.ihmoveis.com.br/v1/properties?status=active" \\
  -H "Authorization: Bearer ih_tok_7f8a92c1e4b30d99"`,
      node: `const res = await fetch("https://api.ihmoveis.com.br/v1/properties?status=active", {
  headers: { Authorization: \`Bearer \${token}\` },
});
const { data } = await res.json();
console.log(data);`,
      php: `<?php
$ch = curl_init("https://api.ihmoveis.com.br/v1/properties?status=active");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ["Authorization: Bearer " . $token]);
echo curl_exec($ch);`,
      python: `import requests

res = requests.get(
    "https://api.ihmoveis.com.br/v1/properties",
    params={"status": "active"},
    headers={"Authorization": f"Bearer {token}"},
)
print(res.json())`,
    },
    sampleResponse: `{
  "data": [
    {
      "id": "IH-304",
      "name": "Cobertura Jardins",
      "daily_rate": 680.0,
      "occupancy_rate": 0.89,
      "channels": ["airbnb", "booking", "vrbo", "google", "olx"]
    }
  ]
}`,
  },
  {
    id: 'calendar',
    group: 'Calendário',
    title: 'Sincronizar e Bloquear Datas',
    method: 'POST',
    path: 'https://api.ihmoveis.com.br/v1/calendar/sync',
    summary: 'Bloqueie datas para uso pessoal ou sincronize disponibilidade em todos os portais.',
    article:
      'Ao enviar um intervalo de datas para bloqueio ou liberação, a Ihmóveis propaga automaticamente a atualização para Airbnb, Booking, VRBO, Google e OLX em poucos segundos, evitando reservas duplicadas.',
    params: [
      { name: 'property_id', type: 'string', required: true, desc: 'ID do imóvel (ex: IH-304)' },
      { name: 'start_date', type: 'string', required: true, desc: 'Data inicial (YYYY-MM-DD)' },
      { name: 'end_date', type: 'string', required: true, desc: 'Data final (YYYY-MM-DD)' },
      { name: 'action', type: 'string', required: true, desc: 'block ou unblock' },
    ],
    snippets: {
      curl: `curl -X POST "https://api.ihmoveis.com.br/v1/calendar/sync" \\
  -H "Authorization: Bearer ih_tok_7f8a92c1e4b30d99" \\
  -H "Content-Type: application/json" \\
  -d '{"property_id":"IH-304","start_date":"2026-12-20","end_date":"2026-12-26","action":"block"}'`,
      node: `const res = await fetch("https://api.ihmoveis.com.br/v1/calendar/sync", {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${token}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    property_id: "IH-304",
    start_date: "2026-12-20",
    end_date: "2026-12-26",
    action: "block",
  }),
});
console.log(await res.json());`,
      php: `<?php
$ch = curl_init("https://api.ihmoveis.com.br/v1/calendar/sync");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
  "Authorization: Bearer " . $token,
  "Content-Type: application/json",
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
  "property_id" => "IH-304",
  "start_date" => "2026-12-20",
  "end_date" => "2026-12-26",
  "action" => "block",
]));
echo curl_exec($ch);`,
      python: `import requests

res = requests.post(
    "https://api.ihmoveis.com.br/v1/calendar/sync",
    headers={"Authorization": f"Bearer {token}"},
    json={
        "property_id": "IH-304",
        "start_date": "2026-12-20",
        "end_date": "2026-12-26",
        "action": "block",
    },
)
print(res.json())`,
    },
    sampleResponse: `{
  "synced": true,
  "property_id": "IH-304",
  "propagated_channels": ["airbnb", "booking", "vrbo", "google", "olx"],
  "updated_at": "2026-12-02T17:58:10-03:00"
}`,
  },
  {
    id: 'payouts',
    group: 'Financeiro',
    title: 'Consultar Extrato de Repasses',
    method: 'GET',
    path: 'https://api.ihmoveis.com.br/v1/payouts',
    summary: 'Obtenha o detalhamento de taxas do canal, 12% da Ihmóveis e repasse líquido.',
    article:
      'Ideal para conciliação financeira automatizada. Cada registro traz o valor bruto da reserva, a taxa descontada pela plataforma, o valor já taxado, os 12% da Ihmóveis e a data prevista de pagamento (até 5 dias úteis).',
    params: [
      { name: 'month', type: 'string', required: false, desc: 'Mês de referência (YYYY-MM)' },
      { name: 'property_id', type: 'string', required: false, desc: 'Filtrar por imóvel específico' },
    ],
    snippets: {
      curl: `curl -X GET "https://api.ihmoveis.com.br/v1/payouts?month=2026-11" \\
  -H "Authorization: Bearer ih_tok_7f8a92c1e4b30d99"`,
      node: `const res = await fetch("https://api.ihmoveis.com.br/v1/payouts?month=2026-11", {
  headers: { Authorization: \`Bearer \${token}\` },
});
console.log(await res.json());`,
      php: `<?php
$ch = curl_init("https://api.ihmoveis.com.br/v1/payouts?month=2026-11");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ["Authorization: Bearer " . $token]);
echo curl_exec($ch);`,
      python: `import requests

res = requests.get(
    "https://api.ihmoveis.com.br/v1/payouts",
    params={"month": "2026-11"},
    headers={"Authorization": f"Bearer {token}"},
)
print(res.json())`,
    },
    sampleResponse: `{
  "month": "2026-11",
  "gross_amount": 11256.68,
  "platform_fee": 1688.50,
  "after_platform_tax": 9568.18,
  "ihmoveis_fee_pct": 12,
  "ihmoveis_fee": 1148.18,
  "net_payout": 8420.00,
  "status": "paid"
}`,
  },
]

const LANG_TABS: { id: CodeLang; label: string }[] = [
  { id: 'curl', label: 'cURL' },
  { id: 'node', label: 'Node.js' },
  { id: 'php', label: 'PHP' },
  { id: 'python', label: 'Python' },
]

interface ApiDocsPageProps {
  onBackHome: () => void
}

export function ApiDocsPage({ onBackHome }: ApiDocsPageProps) {
  const [selectedId, setSelectedId] = useState(API_DOCS[0].id)
  const [lang, setLang] = useState<CodeLang>('curl')
  const [copied, setCopied] = useState(false)
  const [ranEndpointId, setRanEndpointId] = useState<string | null>(null)

  const currentDoc = API_DOCS.find((d) => d.id === selectedId) ?? API_DOCS[0]

  const handleCopy = () => {
    navigator.clipboard?.writeText(currentDoc.snippets[lang])
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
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
        <Reveal className="max-w-3xl text-left mb-12">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#111111] leading-[1.08] tracking-tight mb-5">
            Documentação da <span className="text-[#FF6B00]">API Ihmóveis</span>
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Integre imóveis, calendários e extratos de repasse com seus sistemas internos. Escolha um caso de uso no menu lateral, teste o cURL e copie os exemplos prontos em Node.js, PHP ou Python.
          </p>
        </Reveal>

        {/* Layout estilo HubSpot: Menu lateral + Artigo + Runner cURL/Código */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Menu lateral (pills horizontais no mobile, vertical fixo no desktop) */}
          <aside className="lg:col-span-3 min-w-0 bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.05)] p-3 sm:p-4 text-left lg:sticky lg:top-24">
            <div className="text-xs font-bold uppercase tracking-wider text-neutral-400 px-3 pb-2 mb-2 border-b border-neutral-100">
              Casos de uso
            </div>
            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
              {API_DOCS.map((doc) => {
                const active = doc.id === currentDoc.id
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(doc.id)
                      setRanEndpointId(null)
                    }}
                    className={`flex-shrink-0 lg:flex-shrink lg:w-full text-left px-3 py-2.5 rounded-xl transition-colors flex flex-col gap-0.5 ${
                      active
                        ? 'bg-[#FFF7ED] text-[#FF6B00] font-bold'
                        : 'text-neutral-700 hover:bg-neutral-50 font-medium'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-wider opacity-70 whitespace-nowrap">
                      {doc.group}
                    </span>
                    <span className="text-xs sm:text-sm leading-snug whitespace-nowrap lg:whitespace-normal">
                      {doc.title}
                    </span>
                  </button>
                )
              })}
            </nav>
          </aside>

          {/* Conteúdo principal + Painel de Código / cURL */}
          <div className="lg:col-span-9 min-w-0 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Artigo do caso de uso */}
            <article className="xl:col-span-6 min-w-0 bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.05)] p-5 sm:p-7 text-left space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    currentDoc.method === 'GET'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-[#FFF7ED] text-[#FF6B00]'
                  }`}
                >
                  {currentDoc.method}
                </span>
                <code className="text-xs text-neutral-600 bg-neutral-100 px-2.5 py-1 rounded-lg break-all">
                  {currentDoc.path}
                </code>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#111111] mb-2">{currentDoc.title}</h2>
                <p className="text-sm font-medium text-neutral-700">{currentDoc.summary}</p>
              </div>

              <p className="text-sm text-neutral-600 leading-relaxed">{currentDoc.article}</p>

              {/* Parâmetros */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-3">
                  Parâmetros
                </h3>
                <div className="divide-y divide-neutral-100 border border-neutral-200/70 rounded-2xl overflow-hidden">
                  {currentDoc.params.map((param) => (
                    <div key={param.name} className="p-3.5 text-xs space-y-1">
                      <div className="flex items-center gap-2">
                        <code className="font-bold text-[#111111]">{param.name}</code>
                        <span className="text-neutral-400">{param.type}</span>
                        {param.required && (
                          <span className="text-[10px] font-bold text-[#FF6B00]">obrigatório</span>
                        )}
                      </div>
                      <p className="text-neutral-600">{param.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* Espaço dedicado para código (cURL, Node, PHP, Python) + Executar cURL */}
            <div className="xl:col-span-6 min-w-0 space-y-4">
              <div className="bg-[#111111] text-white rounded-3xl overflow-hidden shadow-xl border border-white/10 text-left">
                {/* Barra de linguagens */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/10">
                  <div className="flex flex-wrap items-center gap-1">
                    {LANG_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setLang(tab.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          lang === tab.id
                            ? 'bg-[#FF6B00] text-white'
                            : 'text-white/65 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#FFB800]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copiado' : 'Copiar'}</span>
                  </button>
                </div>

                {/* Código */}
                <pre className="p-5 text-xs leading-relaxed overflow-x-auto text-neutral-200 font-mono">
                  <code>{currentDoc.snippets[lang]}</code>
                </pre>

                {/* Barra de execução cURL */}
                <div className="px-5 py-3.5 bg-white/[0.04] border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-white/60">
                    <Terminal className="w-3.5 h-3.5 text-[#FFB800]" />
                    Sandbox interativo
                  </span>
                  <button
                    type="button"
                    onClick={() => setRanEndpointId(currentDoc.id)}
                    className="inline-flex items-center gap-1.5 bg-[#FF6B00] hover:bg-[#E05A00] text-white px-4 py-1.5 rounded-full text-xs font-bold transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Executar cURL</span>
                  </button>
                </div>
              </div>

              {/* Resposta da execução */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.05)] overflow-hidden text-left">
                <div className="px-5 py-3 border-b border-neutral-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#111111]">
                    <Code2 className="w-4 h-4 text-[#FF6B00]" />
                    <span>
                      {ranEndpointId === currentDoc.id
                        ? 'Resposta da execução'
                        : 'Exemplo de resposta'}
                    </span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                    200 OK {ranEndpointId === currentDoc.id ? '• 42 ms' : ''}
                  </span>
                </div>
                <pre className="p-5 text-xs leading-relaxed overflow-x-auto text-neutral-800 bg-[#FAFAFA] font-mono">
                  <code>{currentDoc.sampleResponse}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </div>
  )
}
