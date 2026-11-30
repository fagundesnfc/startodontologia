import { clinica, depoimentos } from '../data/clinica'
import { IconeEstrela, IconeGoogle } from './Icones'
import Reveal from './Reveal'

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="section">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Depoimentos</span>
          <h2 className="titulo">Quem sorri com a Start recomenda</h2>
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {depoimentos.map((d, i) => (
            <Reveal as="li" key={i} delay={i * 100} className="card flex flex-col p-6">
              <span className="flex text-amber-400" aria-label="5 de 5 estrelas" role="img">
                {Array.from({ length: 5 }).map((_, j) => (
                  <IconeEstrela key={j} className="h-4 w-4" />
                ))}
              </span>
              <blockquote className="mt-4 flex-1 leading-relaxed text-grafite-700">“{d.texto}”</blockquote>
              <p className="mt-5 border-t border-grafite/5 pt-4 text-sm">
                <strong className="font-display font-semibold">{d.nome}</strong>
                <span className="text-grafite-500"> · {d.tratamento}</span>
              </p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12">
          <div className="card flex flex-col items-center gap-5 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-offwhite">
                <IconeGoogle className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold">Já é paciente? Deixe sua avaliação no Google</h3>
                <p className="text-sm text-grafite-700">Sua opinião ajuda outras pessoas a encontrarem um atendimento de confiança.</p>
              </div>
            </div>
            <a href={clinica.avaliarGoogle} target="_blank" rel="noopener noreferrer" className="btn-primario shrink-0">
              Avaliar no Google
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
