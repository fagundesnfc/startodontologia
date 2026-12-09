import { useState, type ReactNode } from 'react'
import { clinica } from '../data/clinica'
import { useStatusFuncionamento } from './Horarios'
import { IconeEstrela, IconeInstagram, IconeLocal, IconePix, IconeRelogio, IconeWhatsApp } from './Icones'
import { copiar } from './Pagamento'

const item =
  'flex min-h-[4.5rem] flex-col items-center justify-center gap-1.5 rounded-2xl bg-white px-2 py-3 text-center shadow-card transition hover:-translate-y-0.5 hover:shadow-soft'

function Rotulo({ icone, titulo, sub }: { icone: ReactNode; titulo: string; sub: string }) {
  return (
    <>
      {icone}
      <span className="text-sm font-semibold leading-tight text-grafite">{titulo}</span>
      <span className="text-[0.7rem] leading-tight text-grafite-500">{sub}</span>
    </>
  )
}

/** Atalhos para as informações principais, exibidos no topo da página */
export default function AcessoRapido() {
  const { aberto } = useStatusFuncionamento()
  const [pixCopiado, setPixCopiado] = useState(false)

  const copiarPix = async () => {
    if (await copiar(clinica.pix)) {
      setPixCopiado(true)
      setTimeout(() => setPixCopiado(false), 2500)
    }
  }

  const externo = { target: '_blank', rel: 'noopener noreferrer' }

  return (
    <nav aria-label="Acesso rápido" className="mt-8">
      <ul className="grid grid-cols-3 gap-2 sm:gap-3">
        <li>
          <a href={clinica.whatsapp} {...externo} className={item}>
            <Rotulo icone={<IconeWhatsApp className="h-5 w-5 text-[#1C9D4F]" />} titulo="WhatsApp" sub={clinica.telefone} />
          </a>
        </li>
        <li>
          <a href={clinica.instagramClinica.url} {...externo} className={item}>
            <Rotulo icone={<IconeInstagram className="h-5 w-5 text-petroleo" />} titulo="Instagram" sub="Siga a clínica" />
          </a>
        </li>
        <li>
          <a href={clinica.avaliarGoogle} {...externo} className={item}>
            <Rotulo icone={<IconeEstrela className="h-5 w-5 text-amber-500" />} titulo="Avaliações" sub="Avalie no Google" />
          </a>
        </li>
        <li>
          <a href={clinica.comoChegar} {...externo} className={item}>
            <Rotulo icone={<IconeLocal className="h-5 w-5 text-petroleo" />} titulo="Maps" sub="Como chegar" />
          </a>
        </li>
        <li>
          <button type="button" onClick={copiarPix} className={`${item} w-full`} aria-label={`Copiar chave Pix ${clinica.pix}`}>
            <Rotulo
              icone={<IconePix className="h-5 w-5 text-petroleo" />}
              titulo="Pix"
              sub={pixCopiado ? 'Chave copiada!' : 'Copiar chave'}
            />
          </button>
          <span role="status" aria-live="polite" className="sr-only">
            {pixCopiado ? 'Chave Pix copiada para a área de transferência.' : ''}
          </span>
        </li>
        <li>
          <a href="#contato" className={item}>
            <Rotulo
              icone={<IconeRelogio className="h-5 w-5 text-petroleo" />}
              titulo="Horários"
              sub={aberto ? 'Aberto agora' : 'Fechado agora'}
            />
          </a>
        </li>
      </ul>
    </nav>
  )
}
