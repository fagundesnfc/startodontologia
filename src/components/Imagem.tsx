import { useState, type ImgHTMLAttributes } from 'react'

type Props = ImgHTMLAttributes<HTMLImageElement> & { alt: string }

/**
 * <img> com lazy-loading por padrão e um fundo neutro caso o arquivo
 * ainda não exista em public/images (evita ícone de imagem quebrada).
 */
export default function Imagem({ className = '', loading = 'lazy', ...props }: Props) {
  const [erro, setErro] = useState(false)
  if (erro) {
    return (
      <div
        role="img"
        aria-label={props.alt}
        className={`flex items-center justify-center bg-gradient-to-br from-cinza to-petroleo-light p-4 text-center text-xs text-grafite-500 ${className}`}
      >
        {props.alt}
      </div>
    )
  }
  return (
    <img
      decoding="async"
      loading={loading}
      className={className}
      onError={() => setErro(true)}
      {...props}
    />
  )
}
