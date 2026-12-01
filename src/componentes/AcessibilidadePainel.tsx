import { useEffect, useRef, useState, type ReactNode } from 'react'
import { MdAccessibilityNew, MdClose, MdFormatSize, MdContrast, MdMotionPhotosOff, MdRecordVoiceOver, MdCheck, MdChevronRight } from 'react-icons/md'
import { useAcessibilidade } from '../contextos/AcessibilidadeContexto'
import estilos from './AcessibilidadePainel.module.css'

type OpcaoProps = {
  icone: ReactNode
  titulo: string
  descricao: string
  onClick: () => void
  ligado?: boolean
  rotulo: string
}

function Opcao({ icone, titulo, descricao, onClick, ligado, rotulo }: OpcaoProps) {
  const temChave = typeof ligado === 'boolean'
  return (
    <button
      type="button"
      className={estilos.opcao}
      onClick={onClick}
      aria-label={rotulo}
      {...(temChave ? { role: 'switch', 'aria-checked': ligado } : {})}
    >
      <span className={estilos.icone} aria-hidden="true">{icone}</span>
      <span className={estilos.conteudo}>
        <span className={estilos.opcaoTitulo}>{titulo}</span>
        <span className={estilos.opcaoDescricao}>{descricao}</span>
      </span>
      {temChave
        ? <span className={`${estilos.chave} ${ligado ? estilos.chaveLigada : ''}`} aria-hidden="true" />
        : <MdChevronRight size={24} aria-hidden="true" />}
    </button>
  )
}

export function AcessibilidadePainel() {
  const [aberto, setAberto] = useState(false)
  const fechar = useRef<HTMLButtonElement>(null)
  const { nivelTexto, altoContraste, reduzirMovimento, alternarTextoMaior, alternarAltoContraste, alternarReducaoMovimento } = useAcessibilidade()

  const textoNivel = nivelTexto === 'normal' ? 'Normal' : nivelTexto === 'grande' ? 'Grande' : 'Muito grande'

  useEffect(() => {
    if (!aberto) return
    fechar.current?.focus()
    const aoTeclar = (e: KeyboardEvent) => { if (e.key === 'Escape') setAberto(false) }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [aberto])

  return (
    <>
      <button type="button" className={estilos.botao} onClick={() => setAberto(true)} aria-haspopup="dialog" aria-label="Abrir opções de acessibilidade" title="Permite ajustar o texto, o contraste e as animações">
        <MdAccessibilityNew size={22} aria-hidden="true" />
        <span>Acessibilidade</span>
      </button>

      {aberto && (
        <div className={estilos.fundo} onClick={() => setAberto(false)}>
          <div className={estilos.modal} role="dialog" aria-modal="true" aria-labelledby="acess-titulo" onClick={(e) => e.stopPropagation()}>
            <div className={estilos.topo}>
              <div>
                <p className={estilos.rotulo}>INCLUSÃO DIGITAL</p>
                <h2 id="acess-titulo" className={estilos.titulo}>Acessibilidade</h2>
              </div>
              <button ref={fechar} type="button" className={estilos.fechar} onClick={() => setAberto(false)} aria-label="Fechar painel de acessibilidade">
                <MdClose size={24} aria-hidden="true" />
              </button>
            </div>

            <p className={estilos.explicacao}>Personalize sua experiência no DigiWay. Ajuste as opções conforme suas necessidades.</p>

            <Opcao icone={<MdFormatSize size={24} />} titulo="Tamanho do texto" descricao={`Tamanho atual: ${textoNivel}. Clique para mudar.`} rotulo={`Tamanho do texto: ${textoNivel}`} onClick={alternarTextoMaior} />
            <Opcao icone={<MdContrast size={24} />} titulo="Alto contraste" descricao="Destaca as cores e melhora a diferenciação visual dos elementos compatíveis." rotulo="Alto contraste" ligado={altoContraste} onClick={alternarAltoContraste} />
            <Opcao icone={<MdMotionPhotosOff size={24} />} titulo="Reduzir movimento" descricao="Desativa as animações e transições da interface." rotulo="Reduzir movimento" ligado={reduzirMovimento} onClick={alternarReducaoMovimento} />

            <div className={estilos.dica}>
              <MdRecordVoiceOver size={25} aria-hidden="true" />
              <div>
                <strong>Leitor de tela</strong>
                <span>Você pode usar leitores como NVDA, JAWS ou o VoiceOver para navegar pelo site utilizando recursos de voz.</span>
              </div>
            </div>

            <button type="button" className={estilos.concluir} onClick={() => setAberto(false)}>
              <MdCheck size={22} aria-hidden="true" />
              Concluir
            </button>
          </div>
        </div>
      )}
    </>
  )
}
