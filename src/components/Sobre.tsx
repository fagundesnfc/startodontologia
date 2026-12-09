import { clinica, img } from '../data/clinica'
import { IconeInstagram } from './Icones'
import Imagem from './Imagem'
import Reveal from './Reveal'

const focos = ['Estética', 'Reabilitação oral']

export default function Sobre() {
  return (
    <section id="sobre" className="section bg-white">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-sm">
          <div aria-hidden className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] bg-petroleo-light" />
          {/* Foto em public/images/dra-debora.jpg (1022x1600) */}
          <Imagem
            src={img('dra-debora.jpg')}
            alt="Dra. Débora Santos, cirurgiã-dentista e fundadora da Start Clínica Odontológica, sorrindo com o uniforme rosa da clínica e segurando um alinhador transparente"
            width={1022}
            height={1600}
            className="relative aspect-[1022/1600] w-full rounded-[2rem] object-cover object-center shadow-soft"
          />
        </Reveal>

        <Reveal delay={100}>
          <span className="eyebrow">Nossa história</span>
          <h2 className="titulo">Uma clínica nascida de uma vocação</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-grafite-700">
            <p>
              A Start Clínica Odontológica nasceu da trajetória da {clinica.responsavel}, cirurgiã-dentista
              formada pela Unicid. Depois de passar por diferentes áreas profissionais, ela encontrou na
              Odontologia a sua vocação e, com coragem, perseverança e fé, concluiu a formação.
            </p>
            <p>
              Após cinco anos de experiência em clínicas, decidiu criar um espaço próprio para oferecer o
              atendimento que sempre idealizou: personalizado, humanizado e acolhedor. Hoje a Start conta com
              uma equipe de dentistas que compartilha esse cuidado e dá atenção especial a crianças e
              pacientes especiais.
            </p>
          </div>
          <p className="mt-6 border-l-4 border-petroleo pl-4 font-display text-lg font-semibold text-grafite">
            O sorriso dos seus sonhos começa aqui.
          </p>
          <div className="mt-8 rounded-2xl bg-offwhite p-5">
            <p className="font-display font-semibold">{clinica.responsavel}</p>
            <p className="mt-1 text-sm text-grafite-500">
              Fundadora · {clinica.profissao} · {clinica.cro}
            </p>
            <p className="mt-3 text-sm text-grafite-700">Atuação com foco em:</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {focos.map((f) => (
                <li key={f} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-grafite-700">
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <a
            href={clinica.instagramDra.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secundario mt-8"
          >
            <IconeInstagram className="h-5 w-5" />
            Acompanhe no Instagram {clinica.instagramDra.usuario}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
