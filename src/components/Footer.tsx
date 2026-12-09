import { clinica, horariosResumo, menu } from '../data/clinica'
import { IconeInstagram, IconeWhatsApp } from './Icones'
import Logo from './Logo'

export default function Footer() {
  const ano = new Date().getFullYear()
  return (
    <footer className="bg-grafite text-white/80">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo claro />
          <p className="mt-4 text-sm leading-relaxed">
            {clinica.responsavel}
            <br />
            Fundadora · {clinica.profissao} — {clinica.cro}
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={clinica.instagramClinica.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram da clínica (${clinica.instagramClinica.usuario})`}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-petroleo"
            >
              <IconeInstagram className="h-5 w-5" />
            </a>
            <a
              href={clinica.instagramDra.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram da Dra. Débora (${clinica.instagramDra.usuario})`}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-petroleo"
            >
              <IconeInstagram className="h-5 w-5" />
            </a>
            <a
              href={clinica.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da clínica"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-whatsapp hover:text-grafite"
            >
              <IconeWhatsApp className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-display font-semibold text-white">Navegação</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {menu.map((m) => (
              <li key={m.href}>
                <a href={m.href} className="hover:text-white">
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display font-semibold text-white">Contato</h2>
          <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed">
            <p>
              {clinica.endereco.rua} – {clinica.endereco.bairro}
              <br />
              {clinica.endereco.cidade} – {clinica.endereco.uf}, {clinica.endereco.cep}
            </p>
            <p>
              <a href={`tel:${clinica.telefoneE164}`} className="hover:text-white">
                {clinica.telefone}
              </a>
            </p>
            <p>
              <a href={clinica.instagramClinica.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {clinica.instagramClinica.usuario}
              </a>
              {' · '}
              <a href={clinica.instagramDra.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {clinica.instagramDra.usuario}
              </a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="font-display font-semibold text-white">Horários</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {horariosResumo.map((h) => (
              <li key={h.dias} className="flex justify-between gap-4">
                <span>{h.dias}</span>
                <span className="tabular-nums text-white">{h.horas}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-site py-6 text-center text-xs text-white/70">
          © {ano} {clinica.nome} · {clinica.responsavel}, fundadora — {clinica.cro}
        </p>
      </div>
    </footer>
  )
}
