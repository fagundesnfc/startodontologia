import { clinica } from '../data/clinica'
import { IconeWhatsApp } from './Icones'
import Reveal from './Reveal'

export default function CtaFinal() {
  return (
    <section aria-labelledby="cta-titulo" className="bg-offwhite py-16 sm:py-20">
      <div className="container-site">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-grafite px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-petroleo/40 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-petroleo/30 blur-3xl" />
          <h2 id="cta-titulo" className="relative text-3xl font-semibold sm:text-4xl">
            Agende sua avaliação
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/80">
            Dê o primeiro passo para o sorriso que você merece. Fale com a gente pelo WhatsApp e escolha o
            melhor horário.
          </p>
          <a
            href={clinica.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp relative mt-8 !px-8 !py-4"
          >
            <IconeWhatsApp className="h-5 w-5" />
            Agendar pelo WhatsApp
          </a>
          <p className="relative mt-4 text-sm text-white/70">{clinica.telefone}</p>
        </Reveal>
      </div>
    </section>
  )
}
