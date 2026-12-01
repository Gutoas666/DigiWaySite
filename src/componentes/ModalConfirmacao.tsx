import { useEffect, useState } from 'react'
import { MdHelpOutline, MdWarningAmber } from 'react-icons/md'
import estilos from './ModalConfirmacao.module.css'

interface ModalConfirmacaoProps {
  exibir: boolean
  titulo: string
  texto: string
  // Recebe a senha atual digitada (vazia quando 'pedirSenha' é falso)
  confirmar: (senhaAtual: string) => void
  cancelar: () => void
  // Pede a senha atual (necessária para alterar e-mail/senha ou excluir a conta)
  pedirSenha?: boolean
  perigo?: boolean
  rotuloConfirmar?: string
}

function Conteudo({ titulo, texto, confirmar, cancelar, pedirSenha, perigo, rotuloConfirmar }: Omit<ModalConfirmacaoProps, 'exibir'>) {
  const [senha, setSenha] = useState('')

  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => { if (e.key === 'Escape') cancelar() }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [cancelar])

  const bloqueado = Boolean(pedirSenha) && senha.length === 0

  return (
    <div className={estilos.fundo} role="presentation">
      <form
        className={`${estilos.conteiner} ${perigo ? estilos.perigo : ''}`}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirmacao-titulo"
        aria-describedby="confirmacao-texto"
        onSubmit={(e) => { e.preventDefault(); if (!bloqueado) confirmar(senha) }}
      >
        <div className={estilos.icone}>{perigo ? <MdWarningAmber size={32} /> : <MdHelpOutline size={32} />}</div>
        <p id="confirmacao-titulo" className={estilos.titulo}>{titulo}</p>
        <p id="confirmacao-texto" className={estilos.mensagem}>{texto}</p>

        {pedirSenha && (
          <div className={estilos.campoSenha}>
            <label htmlFor="confirmacao-senha">Senha atual</label>
            <input id="confirmacao-senha" type="password" autoComplete="current-password" placeholder="Digite sua senha atual" value={senha} onChange={(e) => setSenha(e.target.value)} autoFocus />
          </div>
        )}

        <div className={estilos.botoes}>
          <button type="submit" className={estilos.botaoConfirmar} disabled={bloqueado} autoFocus={!pedirSenha}>
            {rotuloConfirmar ?? 'Confirmar'}
          </button>
          <button type="button" className={estilos.botaoCancelar} onClick={cancelar}>Cancelar</button>
        </div>
      </form>
    </div>
  )
}

export function ModalConfirmacao({ exibir, ...resto }: ModalConfirmacaoProps) {
  if (!exibir) return null
  return <Conteudo {...resto} />
}
