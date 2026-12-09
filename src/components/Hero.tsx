import { clinica, img } from '../data/clinica'
import { IconeEstrela, IconeLocal, IconeWhatsApp } from './Icones'
import AcessoRapido from './AcessoRapido'
import Imagem from './Imagem'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-24 sm:pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-petroleo-light blur-3xl"
      />
      <div className="container-site relative grid items-center gap-12 pb-16 sm:pb-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-grafite-700 shadow-card sm:text-sm">
            <IconeLocal className="h-4 w-4 text-petroleo" />
            Guaianazes · São Paulo – SP
          </p>
          <h1 className="text-4xl font-semibold leading-[1.1] text-grafite sm:text-5xl lg:text-6xl">
            O sorriso dos seus sonhos <span className="text-petroleo">começa aqui</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-grafite-700">
            Atendimento personalizado, humanizado e acolhedor em Guaianazes. Nossa equipe de dentistas
            cuida de estética, próteses, implantes, ortodontia e muito mais, para adultos e crianças.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={clinica.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !px-7 !py-4">
              <IconeWhatsApp className="h-5 w-5" />
              Agendar pelo WhatsApp
            </a>
            <a href="#resultados" className="btn-secundario !px-7 !py-4">
              Ver resultados
            </a>
          </div>
          <AcessoRapido />
          <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 text-sm">
            <div>
              <dt className="text-grafite-500">Avaliação</dt>
              <dd className="font-display font-semibold">Personalizada</dd>
            </div>
            <div>
              <dt className="text-grafite-500">Sábados</dt>
              <dd className="font-display font-semibold">até 14h30</dd>
            </div>
            <div>
              <dt className="text-grafite-500">Pagamento</dt>
              <dd className="font-display font-semibold">Pix e cartões</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="overflow-hidden rounded-[2rem] bg-white p-2 shadow-soft">
            <Imagem
              src={img('clareamento-consultorio-antes-depois.jpg')}
              alt="Antes e depois de clareamento de consultório realizado na Start Clínica Odontológica"
              loading="eager"
              fetchPriority="high"
              width={720}
              height={720}
              className="aspect-square w-full rounded-[1.6rem] object-cover object-center"
            />
          </div>
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-soft sm:-left-6">
            <span className="flex text-amber-400" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <IconeEstrela key={i} className="h-4 w-4" />
              ))}
            </span>
            <span className="text-sm">
              <strong className="block font-display text-grafite">Clareamento</strong>
              <span className="text-grafite-500">resultado real</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
