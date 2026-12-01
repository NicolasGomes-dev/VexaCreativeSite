
import Image from "next/image"

const clients = [
  {
    name: "Elas em Movimento",
    logo: "/clientes/elas-em-movimento.png",
  },
  {
    name: "San Carlos Auto Peças",
    logo: "/clientes/san-carlos.png",
  },
  {
    name: "Buena Hair",
    logo: "/clientes/buena-hair.png",
  },
  {
    name: "META E-MOTORS",
    logo: "/clientes/meta-e-motors.png",
  },
  {
    name: "Baratão Auto Peças",
    logo: "/clientes/baratao.png",
  },
  {
    name: "Aguilera",
    logo: "/clientes/aguilera.png",
  },
]

export function Clients() {
  return (
    <section
      id="clientes"
      className="relative overflow-hidden border-t border-white/5 bg-[#09090B] py-20 md:py-28"
    >
      {/* Glow de fundo */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[180px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">

        {/* Cabeçalho */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-400">
            Experiência & confiança
          </span>

          <h2 className="mt-5 text-balance text-4xl font-black tracking-tight text-white md:text-5xl">
            Marcas que confiaram
            <span className="text-violet-400"> na VEXA.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-400 md:text-lg">
            Empresas que confiaram em nosso trabalho para desenvolver
            projetos, fortalecer marcas e construir presença digital.
          </p>
        </div>

        {/* Logos */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {clients.map((client) => (
            <div
              key={client.name}
              className="group flex min-h-[160px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-violet-500/40 hover:bg-white/[0.05] md:min-h-[190px]"
            >
              <div className="relative flex h-[100px] w-full items-center justify-center">
                <Image
                  src={client.logo}
                  alt={`Logo ${client.name}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-contain transition-all duration-300 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <p className="text-gray-400">
            Sua empresa também pode fazer parte dessa lista.
          </p>

          <a
            href="#contato"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-violet-500/20"
          >
            Vamos trabalhar juntos →
          </a>
        </div>

      </div>
    </section>
  )
}
