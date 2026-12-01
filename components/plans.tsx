
"use client"

import {
  Check,
  Video,
  Globe,
  Image,
  Layers,
  Clapperboard,
  Camera,
  Megaphone,
  Palette,
  FileText,
  Monitor,
  Search,
  Lightbulb,
  Smartphone,
  ArrowUpRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const monthlyPlans = [
  {
    name: "VEXA START",
    category: "PARA COMEÇAR",
    tagline: "O básico para manter sua marca ativa.",
    description:
      "Uma solução objetiva para empresas que precisam manter consistência nas redes sociais.",
    price: "790",
    quantity: "4 posts por mês · Instagram",
    features: [
      "4 posts estáticos por mês",
      "Legendas objetivas para cada post",
      "Agendamento e publicação no Instagram",
      "1 rodada de ajustes por peça",
      "Produção remota com materiais enviados",
    ],
    featured: false,
  },
  {
    name: "VEXA BRAND",
    category: "PRESENÇA E POSICIONAMENTO",
    tagline: "Sua marca com estratégia e consistência.",
    description:
      "Conteúdo estratégico para fortalecer sua marca e construir uma presença digital consistente.",
    price: "1.190",
    quantity: "4 posts · 2 carrosséis · até 4 stories",
    features: [
      "4 posts estáticos por mês",
      "2 carrosséis de até 5 páginas",
      "Até 4 stories derivados",
      "Calendário editorial e legendas",
      "Planejamento estratégico de conteúdo",
      "Agendamento e publicação no Instagram",
      "1 rodada de ajustes por conteúdo",
    ],
    featured: true,
  },
  {
    name: "VEXA MOTION",
    category: "CONTEÚDO EM MOVIMENTO",
    tagline: "Mais formatos para movimentar sua marca.",
    description:
      "Uma presença digital mais dinâmica, com conteúdo visual e audiovisual.",
    price: "1.790",
    quantity: "4 posts · 2 carrosséis · 2 reels · até 6 stories",
    features: [
      "4 posts estáticos por mês",
      "2 carrosséis de até 5 páginas",
      "2 Reels de até 60 segundos",
      "Até 6 stories derivados",
      "1 sessão mensal de captação",
      "Roteiro, edição e legendas",
      "Calendário editorial",
      "Agendamento e publicação",
      "1 rodada de ajustes por conteúdo",
    ],
    featured: false,
  },
  {
    name: "VEXA PERFORMANCE",
    category: "ESTRATÉGIA E PERFORMANCE",
    tagline: "Marketing integrado para acelerar resultados.",
    description:
      "Uma estrutura integrada de conteúdo, audiovisual e tráfego para impulsionar o crescimento da empresa.",
    price: "2.490",
    quantity: "4 posts · 2 carrosséis · 4 reels · até 8 stories",
    features: [
      "4 posts estáticos por mês",
      "2 carrosséis de até 5 páginas",
      "4 Reels por mês",
      "Até 8 stories derivados",
      "2 sessões mensais de captação",
      "Roteiro, edição e legendas",
      "Gestão de anúncios Meta Ads",
      "Até 3 criativos para campanhas",
      "Até 2 campanhas principais simultâneas",
      "Monitoramento e otimização de campanhas",
      "Planejamento e calendário editorial",
      "Agendamento e publicação",
      "Relatório estratégico",
    ],
    featured: false,
  },
]

const extraServices = [
  {
    name: "Post estático",
    category: "DESIGN",
    description: "Criação de peça gráfica estratégica para redes sociais.",
    price: "90",
    icon: Image,
    detail: "Arte personalizada para Instagram.",
  },
  {
    name: "Carrossel",
    category: "DESIGN",
    description: "Conteúdo estruturado para gerar atenção e engajamento.",
    price: "170",
    icon: Layers,
    detail: "Carrossel de até 5 páginas.",
  },
  {
    name: "Edição de Reel",
    category: "AUDIOVISUAL",
    description: "Edição de vídeos curtos para redes sociais.",
    price: "130",
    icon: Clapperboard,
    detail: "Vídeo de até 60 segundos.",
  },
  {
    name: "Captação + edição",
    category: "AUDIOVISUAL",
    description: "Produção audiovisual para sua marca ou negócio.",
    price: "200",
    icon: Video,
    detail: "Consulte condições de deslocamento.",
  },
  {
    name: "Pacote de 5 Stories",
    category: "DESIGN",
    description: "Sequência de stories para comunicação e divulgação.",
    price: "120",
    icon: Smartphone,
    detail: "5 artes personalizadas.",
  },
  {
    name: "Gestão de anúncios",
    category: "TRÁFEGO PAGO",
    description: "Estratégia, configuração e acompanhamento de campanhas.",
    price: "690",
    icon: Megaphone,
    detail: "Valor mensal. Investimento em anúncios à parte.",
  },
  {
    name: "Site Express",
    category: "DESENVOLVIMENTO WEB",
    description: "Página estratégica para apresentar e divulgar seu negócio.",
    price: "990",
    icon: Globe,
    detail: "Landing page. Consulte escopo.",
  },
  {
    name: "Site institucional",
    category: "DESENVOLVIMENTO WEB",
    description: "Website profissional para fortalecer sua presença digital.",
    price: "1.990",
    icon: Monitor,
    detail: "Valor inicial. Consulte o escopo.",
  },
  {
    name: "Identidade visual",
    category: "BRANDING",
    description: "Construção visual para fortalecer a identidade da marca.",
    price: "790",
    icon: Palette,
    detail: "Valor inicial.",
  },
  {
    name: "Roteiro para vídeo",
    category: "AUDIOVISUAL",
    description: "Estrutura criativa e estratégica para vídeos.",
    price: "120",
    icon: FileText,
    detail: "Roteiro individual.",
  },
  {
    name: "Pacote 3 vídeos",
    category: "AUDIOVISUAL",
    description: "Produção e edição de vídeos para redes sociais.",
    price: "550",
    icon: Video,
    detail: "Pacote de 3 vídeos.",
  },
  {
    name: "Pacote 5 vídeos",
    category: "AUDIOVISUAL",
    description: "Conteúdo audiovisual para manter sua marca em movimento.",
    price: "970",
    icon: Clapperboard,
    detail: "Pacote de 5 vídeos.",
  },
  {
    name: "Fotografia",
    category: "FOTOGRAFIA",
    description: "Produção fotográfica para marcas, produtos e empresas.",
    price: "450",
    icon: Camera,
    detail: "Valor inicial.",
  },
  {
    name: "Consultoria",
    category: "ESTRATÉGIA",
    description: "Direcionamento estratégico para marketing e posicionamento.",
    price: "450",
    icon: Lightbulb,
    detail: "Sessão de consultoria.",
  },
  {
    name: "Auditoria digital",
    category: "ESTRATÉGIA",
    description: "Análise de presença digital e oportunidades de melhoria.",
    price: "250",
    icon: Search,
    detail: "Análise estratégica.",
  },
]

function ContactButton({ service }: { service: string }) {
  const message = encodeURIComponent(
    `Olá! Tenho interesse no serviço ${service} da VEXA. Gostaria de saber mais.`
  )

  return (
    <a
      href={`https://wa.me/?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 block"
    >
      <Button
        variant="outline"
        className="w-full rounded-xl border-white/10 bg-white/[0.03] text-white transition-all hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white"
      >
        Solicitar este serviço
        <ArrowUpRight className="ml-2 h-4 w-4" />
      </Button>
    </a>
  )
}

export function Plans() {
  return (
    <section
      id="planos"
      className="relative overflow-hidden border-t border-white/5 bg-[#09090B]"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-20 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[180px]" />

        <div className="absolute -left-40 top-[500px] h-[300px] w-[300px] rounded-full bg-fuchsia-500/10 blur-[150px]" />

        <div className="absolute -right-40 bottom-20 h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* INTRO */}
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-violet-400">
            Soluções VEXA
          </span>

          <h2 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Planos claros para{" "}
            <span className="text-violet-400">crescer.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-400">
            Escolha a solução ideal para sua marca. Estratégia, criatividade
            e execução para fortalecer sua presença digital.
          </p>
        </div>

        {/* PLANOS MENSAIS */}
        <div className="mt-20">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400">
              Planos mensais
            </span>

            <h3 className="mt-3 text-3xl font-bold text-white">
              Sua marca em movimento.
            </h3>

            <p className="mt-4 text-sm leading-6 text-gray-400">
              Veja o valor mensal e os detalhes de cada plano para encontrar
              a melhor estrutura para sua empresa.
            </p>
          </div>

          {/* GRID DE PLANOS */}
          <div className="grid items-start gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {monthlyPlans.map((plan) => (
              <article
                key={plan.name}
                className="relative flex flex-col self-start overflow-hidden rounded-2xl border border-violet-500/30 bg-gradient-to-b from-violet-950/40 via-[#111113] to-[#111113] shadow-[0_0_25px_rgba(139,92,246,.06)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/50"
              >
                {/* CARD TOP */}
                <div className="p-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400">
                    {plan.category}
                  </span>

                  <h4 className="mt-4 text-xl font-black text-white">
                    {plan.name}
                  </h4>

                  <p className="mt-3 min-h-[48px] text-sm leading-6 text-gray-400">
                    {plan.tagline}
                  </p>

                  <p className="mt-5 text-sm font-semibold leading-6 text-violet-300">
                    {plan.quantity}
                  </p>

                  {/* PREÇO */}
                  <div className="mt-7 flex items-end gap-2">
                    <span className="mb-2 text-xs text-gray-400">
                      R$
                    </span>

                    <span className="text-4xl font-black tracking-tight text-white">
                      {plan.price}
                    </span>

                    <span className="mb-2 text-xs text-gray-400">
                      /mês
                    </span>
                  </div>

                  {/* CTA */}
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `Olá! Tenho interesse no plano ${plan.name} da VEXA.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 block"
                  >
                    <Button
                      className="w-full rounded-xl font-semibold text-white transition-all bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:opacity-90"
                    >
                      Quero este plano
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                </div>

                {/* FEATURES */}
                <div className="border-t border-white/10 p-6">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    O que está incluído
                  </span>

                  <ul className="mt-5 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-5 text-gray-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* SERVIÇOS AVULSOS */}
        <div className="mt-28">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400">
              Soluções avulsas
            </span>

            <h3 className="mt-3 text-3xl font-bold text-white">
              Precisa de algo pontual?
            </h3>

            <p className="mt-4 text-sm leading-6 text-gray-400">
              Soluções individuais para demandas específicas da sua empresa.
              Escolha o serviço que precisa e solicite um orçamento.
            </p>
          </div>

          {/* GRID DE SERVIÇOS */}
          <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {extraServices.map((service) => {
              const ServiceIcon = service.icon

              return (
                <article
                  key={service.name}
                  className="flex flex-col self-start rounded-2xl border border-white/10 bg-[#111113] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-white/[0.04]"
                >
                  {/* ICON */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-400">
                    <ServiceIcon className="h-5 w-5" />
                  </div>

                  {/* CATEGORY */}
                  <span className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400">
                    {service.category}
                  </span>

                  {/* NAME */}
                  <h4 className="mt-2 text-lg font-bold text-white">
                    {service.name}
                  </h4>

                  {/* DESCRIPTION */}
                  <p className="mt-3 min-h-[48px] text-sm leading-6 text-gray-400">
                    {service.description}
                  </p>

                  {/* PRICE */}
                  <div className="mt-5 flex items-end gap-2">
                    <span className="mb-1 text-xs text-gray-400">
                      R$
                    </span>

                    <span className="text-3xl font-black text-white">
                      {service.price}
                    </span>
                  </div>

                  {/* DETAIL */}
                  <span className="mt-2 text-xs text-gray-500">
                    {service.detail}
                  </span>

                  {/* CTA */}
                  <ContactButton service={service.name} />
                </article>
              )
            })}
          </div>

          {/* OBSERVAÇÃO */}
          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="text-xs leading-6 text-gray-500">
              Os valores apresentados são referências para os serviços
              descritos. Demandas com maior complexidade, deslocamento,
              necessidades específicas ou escopo personalizado poderão
              receber orçamento individual. Investimentos em anúncios,
              domínio e hospedagem não estão inclusos, salvo quando
              especificados.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
