import { clinica, img } from '../data/clinica'
import { IconeInstagram } from './Icones'
import Imagem from './Imagem'
import Reveal from './Reveal'

const focos = ['Estética do sorriso', 'Reabilitação com próteses', 'Odontopediatria']

export default function Sobre() {
  return (
    <section id="sobre" className="section bg-white">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-sm">
          <div aria-hidden className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] bg-petroleo-light" />
          {/* PLACEHOLDER: substitua public/images/dra-debora.jpg pela foto da Dra. Débora */}
          <Imagem
            src={img('dra-debora.jpg')}
            alt="Foto da Dra. Débora Santos, cirurgiã-dentista da Start Clínica Odontológica"
            width={600}
            height={750}
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-center shadow-soft"
          />
        </Reveal>

        <Reveal delay={100}>
          <span className="eyebrow">Quem cuida do seu sorriso</span>
          <h2 className="titulo">{clinica.responsavel}</h2>
          <p className="mt-2 text-sm font-medium text-grafite-500">
            {clinica.profissao} · {clinica.cro}
          </p>
          <div className="mt-6 space-y-4 leading-relaxed text-grafite-700">
            <p>
              Olá! Sou a Débora, dentista e fundadora da Start. Criei a clínica com um propósito simples:
              oferecer um atendimento próximo, sem pressa e sem julgamentos, em que cada paciente entende o
              próprio tratamento e se sente seguro em cada etapa.
            </p>
            <p>
              Meu trabalho é focado em estética, reabilitação oral e odontopediatria — do clareamento à
              prótese, passando pelo cuidado com os pequenos. Aqui o seu sorriso é planejado com carinho,
              técnica e muita atenção aos detalhes.
            </p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {focos.map((f) => (
              <li key={f} className="rounded-full bg-offwhite px-4 py-2 text-sm font-medium text-grafite-700">
                {f}
              </li>
            ))}
          </ul>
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
