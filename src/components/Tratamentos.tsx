import { clinica, servicos, tratamentos } from '../data/clinica'
import { IconeCheck, IconeDeTratamento, IconeWhatsApp } from './Icones'
import Imagem from './Imagem'
import Reveal from './Reveal'

export default function Tratamentos() {
  return (
    <section id="tratamentos" className="section">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Tratamentos</span>
          <h2 className="titulo">Cuidado completo para o seu sorriso</h2>
          <p className="mt-4 text-grafite-700">
            Nossa equipe de dentistas planeja cada tratamento depois de uma avaliação cuidadosa e explica
            tudo de forma simples. Conheça alguns destaques e a lista completa de serviços da clínica.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tratamentos.map((t, i) => (
            <Reveal as="li" key={t.nome} delay={(i % 3) * 80} className="card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-soft">
              <div className="overflow-hidden">
                <Imagem
                  src={t.imagem.src}
                  alt={t.imagem.alt}
                  width={480}
                  height={360}
                  className="aspect-[4/3] w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 items-start gap-4 p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-petroleo-light text-petroleo transition group-hover:bg-petroleo group-hover:text-white">
                  <IconeDeTratamento tipo={t.icone} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold leading-snug">{t.nome}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-grafite-700">{t.descricao}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="card mt-12 p-6 sm:p-8">
          <h3 className="font-display text-xl font-semibold">Tratamentos oferecidos pela clínica</h3>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {servicos.map((s) => (
              <li key={s.nome} className={`flex gap-3 ${s.detalhe ? 'sm:col-span-2 lg:col-span-3' : ''}`}>
                <IconeCheck className="mt-0.5 h-5 w-5 shrink-0 text-petroleo" />
                <span>
                  <span className="font-medium text-grafite">{s.nome}</span>
                  {s.detalhe && <span className="mt-0.5 block text-sm text-grafite-700">{s.detalhe}</span>}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-12 text-center">
          <a href={clinica.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <IconeWhatsApp className="h-5 w-5" />
            Tirar dúvidas pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
