import { useEffect, useState } from 'react'
import { clinica, menu } from '../data/clinica'
import Logo from './Logo'
import { IconeFechar, IconeMenu, IconeWhatsApp } from './Icones'

export default function Header() {
  const [aberto, setAberto] = useState(false)
  const [rolou, setRolou] = useState(false)

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!aberto) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [aberto])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        rolou || aberto ? 'bg-white/95 shadow-card backdrop-blur' : 'bg-offwhite/80 backdrop-blur-sm'
      }`}
    >
      <div className="container-site flex h-16 items-center justify-between sm:h-20">
        <a href="#inicio" onClick={() => setAberto(false)}>
          <Logo />
        </a>

        <nav aria-label="Menu principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm font-medium">
            {menu.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-grafite-700 transition hover:text-petroleo">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={clinica.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primario hidden !px-5 !py-2.5 !text-sm sm:inline-flex"
          >
            <IconeWhatsApp className="h-4 w-4" />
            Agendar avaliação
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-grafite hover:bg-cinza lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? <IconeFechar className="h-6 w-6" /> : <IconeMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Menu principal (celular)"
        className={`overflow-hidden border-t border-grafite/5 bg-white transition-[max-height] duration-300 lg:hidden ${
          aberto ? 'max-h-[30rem]' : 'max-h-0 border-t-0'
        }`}
        hidden={!aberto}
      >
        <ul className="container-site flex flex-col py-3">
          {menu.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setAberto(false)}
                className="block rounded-xl px-3 py-3 font-medium text-grafite hover:bg-offwhite hover:text-petroleo"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="mt-2 px-3 pb-2">
            <a href={clinica.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
              <IconeWhatsApp className="h-5 w-5" />
              Agendar avaliação
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
