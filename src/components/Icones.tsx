import type { SVGProps } from 'react'
import type { IconeTratamento } from '../data/clinica'

type P = SVGProps<SVGSVGElement>

const base = (props: P) => ({
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...props,
})

export const IconeWhatsApp = (props: P) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.35-.2-3.56.93.95-3.47-.22-.36A9.43 9.43 0 0 1 2.6 12.05c0-5.2 4.24-9.44 9.46-9.44 2.52 0 4.9.99 6.68 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.05c0 2 .52 3.96 1.52 5.68L.58 23.62l6.03-1.58a11.33 11.33 0 0 0 5.43 1.38h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.03-1.18-5.89-3.32-8.03" />
  </svg>
)

export const IconeInstagram = (props: P) => (
  <svg {...base(props)}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)

export const IconeMenu = (props: P) => (
  <svg {...base(props)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
)
export const IconeFechar = (props: P) => (
  <svg {...base(props)}><path d="M6 6l12 12M18 6L6 18" /></svg>
)
export const IconeSetaEsq = (props: P) => (
  <svg {...base(props)}><path d="M15 18l-6-6 6-6" /></svg>
)
export const IconeSetaDir = (props: P) => (
  <svg {...base(props)}><path d="M9 18l6-6-6-6" /></svg>
)
export const IconeLocal = (props: P) => (
  <svg {...base(props)}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
)
export const IconeRelogio = (props: P) => (
  <svg {...base(props)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
)
export const IconeTelefone = (props: P) => (
  <svg {...base(props)}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
)
export const IconeCopiar = (props: P) => (
  <svg {...base(props)}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </svg>
)
export const IconeCheck = (props: P) => (
  <svg {...base(props)}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
)
export const IconeEstrela = (props: P) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9L12 2.8Z" />
  </svg>
)
export const IconePix = (props: P) => (
  <svg {...base(props)}>
    <path d="M12 3l9 9-9 9-9-9 9-9Z" />
    <path d="M8 8l4 4 4-4M8 16l4-4 4 4" />
  </svg>
)
export const IconeExpandir = (props: P) => (
  <svg {...base(props)}><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>
)
export const IconeGoogle = (props: P) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden {...props}>
    <path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8Z" />
    <path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23Z" />
    <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8l3.6-2.8Z" />
    <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4Z" />
  </svg>
)

/** Ícones dos cards de tratamento */
export function IconeDeTratamento({ tipo, ...props }: { tipo: IconeTratamento } & P) {
  switch (tipo) {
    case 'sparkle':
      return (
        <svg {...base(props)}>
          <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z" />
          <path d="M18.5 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
        </svg>
      )
    case 'moldeira':
      return (
        <svg {...base(props)}>
          <path d="M4 9c0-2 2-4 8-4s8 2 8 4v2c0 4-3 8-8 8s-8-4-8-8V9Z" />
          <path d="M7 10c1.5 1 3 1.5 5 1.5s3.5-.5 5-1.5" />
        </svg>
      )
    case 'coroa':
      return (
        <svg {...base(props)}>
          <path d="M7.5 4C5 4 4 6.5 4.5 9c.4 2.3 1.5 3.6 2 7 .3 2.4.8 4 1.8 4 1.4 0 1.2-3.2 2-5 .4-.9 1-1.2 1.7-1.2s1.3.3 1.7 1.2c.8 1.8.6 5 2 5 1 0 1.5-1.6 1.8-4 .5-3.4 1.6-4.7 2-7 .5-2.5-.5-5-3-5-2 0-3 1-4.5 1S9.5 4 7.5 4Z" />
        </svg>
      )
    case 'ponte':
      return (
        <svg {...base(props)}>
          <path d="M3 8h18" />
          <rect x="3" y="8" width="5" height="9" rx="2" />
          <rect x="9.5" y="8" width="5" height="9" rx="2" strokeDasharray="2 2" />
          <rect x="16" y="8" width="5" height="9" rx="2" />
        </svg>
      )
    case 'removivel':
      return (
        <svg {...base(props)}>
          <path d="M3 14c0-4 4-8 9-8s9 4 9 8" />
          <path d="M6 14v2a1.5 1.5 0 0 0 3 0v-2M10.5 14v2.5a1.5 1.5 0 0 0 3 0V14M15 14v2a1.5 1.5 0 0 0 3 0v-2" />
          <path d="M3 14h18" />
        </svg>
      )
    case 'faceta':
      return (
        <svg {...base(props)}>
          <path d="M8 4h8a2 2 0 0 1 2 2v9a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V6a2 2 0 0 1 2-2Z" />
          <path d="M14 4v16" strokeDasharray="2 2" />
        </svg>
      )
    case 'restauracao':
      return (
        <svg {...base(props)}>
          <path d="M7.5 4C5 4 4 6.5 4.5 9c.4 2.3 1.5 3.6 2 7 .3 2.4.8 4 1.8 4 1.4 0 1.2-3.2 2-5 .4-.9 1-1.2 1.7-1.2s1.3.3 1.7 1.2c.8 1.8.6 5 2 5 1 0 1.5-1.6 1.8-4 .5-3.4 1.6-4.7 2-7 .5-2.5-.5-5-3-5-2 0-3 1-4.5 1S9.5 4 7.5 4Z" />
          <path d="M10 8.5l2 1.5 2-1.5" />
        </svg>
      )
    case 'nucleo':
      return (
        <svg {...base(props)}>
          <path d="M7.5 4C5 4 4 6.5 4.5 9c.4 2.3 1.5 3.6 2 7 .3 2.4.8 4 1.8 4 1.4 0 1.2-3.2 2-5 .4-.9 1-1.2 1.7-1.2s1.3.3 1.7 1.2c.8 1.8.6 5 2 5 1 0 1.5-1.6 1.8-4 .5-3.4 1.6-4.7 2-7 .5-2.5-.5-5-3-5-2 0-3 1-4.5 1S9.5 4 7.5 4Z" />
          <path d="M12 7v7" />
        </svg>
      )
    case 'limpeza':
      return (
        <svg {...base(props)}>
          <path d="M4 20l8-8" />
          <rect x="11" y="4" width="9" height="6" rx="2" transform="rotate(45 15.5 7)" />
          <path d="M19 15l.6 1.4 1.4.6-1.4.6L19 19l-.6-1.4L17 17l1.4-.6L19 15Z" />
        </svg>
      )
    case 'aparelho':
      return (
        <svg {...base(props)}>
          <path d="M4 10c0-3 3.5-5 8-5s8 2 8 5v2c0 4-3.5 7-8 7s-8-3-8-7v-2Z" />
          <circle cx="9" cy="11" r="1.2" />
          <circle cx="15" cy="11" r="1.2" />
          <path d="M9.5 14.5c1.5 1 3.5 1 5 0" />
        </svg>
      )
  }
}
