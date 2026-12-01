import { useEffect, useRef, type ReactNode } from 'react'
import { MdInfoOutline } from 'react-icons/md'
import estilos from './ModalMensagem.module.css'

interface ModalMensagemProps {
  exibir: boolean
  titulo: string
  texto: string
  ocultar: () => void
  rotuloBotao?: string
  icone?: ReactNode
}

export function ModalMensagem({ exibir, ocultar, titulo, texto, rotuloBotao = 'Fechar', icone }: ModalMensagemProps) {
  const botao = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!exibir) return
    botao.current?.focus()
    const aoTeclar = (e: KeyboardEvent) => { if (e.key === 'Escape') ocultar() }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [exibir, ocultar])

  if (!exibir) return null

  return (
    <div className={estilos.fundo} role="presentation">
      <div className={estilos.conteiner} role="alertdialog" aria-modal="true" aria-labelledby="modal-titulo" aria-describedby="modal-texto">
        <div className={estilos.icone}>{icone ?? <MdInfoOutline size={32} />}</div>
        <p id="modal-titulo" className={estilos.titulo}>{titulo}</p>
        <p id="modal-texto" className={estilos.mensagem}>{texto}</p>
        <button ref={botao} className={estilos.botao} onClick={ocultar}>{rotuloBotao}</button>
      </div>
    </div>
  )
}
