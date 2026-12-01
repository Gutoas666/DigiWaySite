import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { MdLogout } from 'react-icons/md'
import estilos from './Cabecalho.module.css'
import logo from '../../assets/imagens/image.png'
import { AcessibilidadePainel } from '../AcessibilidadePainel'
import { useAutenticacao } from '../../hooks/useAutenticacao'
import { autenticacao } from '../../firebase/Firebase'

const TITULOS: Record<string, string> = {
  '/principal/home': 'DigiWay',
  '/principal/cursos': 'Cursos',
  '/principal/perfil': 'Perfil',
  '/principal/sobre': 'Sobre',
}

export function Cabecalho() {
  const { deslogar } = useAutenticacao()
  const navegacao = useNavigate()
  const { pathname } = useLocation()
  const [saindo, setSaindo] = useState(false)
  const [confirmacaoAberta, setConfirmacaoAberta] = useState(false)
  const [erroLogout, setErroLogout] = useState('')

  const titulo = TITULOS[pathname] ?? 'DigiWay'

  const confirmarSaida = () => {
    if (saindo) return
    setErroLogout('')
    setConfirmacaoAberta(true)
  }

  const cancelarSaida = () => {
    if (!saindo) setConfirmacaoAberta(false)
  }

  const sair = async () => {
    if (saindo) return
    setSaindo(true)
    setErroLogout('')
    try {
      await deslogar()
      setConfirmacaoAberta(false)
      navegacao('/', { replace: true })
    } catch (erro) {
      console.error('Erro ao sair do DigiWay:', erro)
      setErroLogout('Não foi possível concluir a saída. Verifique sua conexão e tente novamente.')
      // Se o Firebase já encerrou a sessão, o usuário não deve permanecer na área privada.
      if (!autenticacao.currentUser) {
        setConfirmacaoAberta(false)
        navegacao('/', { replace: true })
      }
    } finally {
      setSaindo(false)
    }
  }

  return (
    <header className={estilos.conteiner}>
      <div className={estilos.logoCaixa}>
        <img src={logo} alt="Logotipo do DigiWay" className={estilos.logo} />
      </div>

      <h1 className={estilos.titulo}>{titulo}</h1>

      <div className={estilos.acoes}>
        <AcessibilidadePainel />
        <button type="button" className={estilos.saida} onClick={confirmarSaida} disabled={saindo} aria-label="Sair da conta" title="Sair da conta">
          <MdLogout size={23} aria-hidden="true" />
        </button>
      </div>

      {confirmacaoAberta && (
        <div className={estilos.fundo} onClick={cancelarSaida}>
          <div className={estilos.modal} role="alertdialog" aria-modal="true" aria-labelledby="sair-titulo" onClick={(e) => e.stopPropagation()}>
            <div className={estilos.modalIcone}><MdLogout size={32} aria-hidden="true" /></div>
            <p id="sair-titulo" className={estilos.modalTitulo}>Sair do DigiWay?</p>
            <p className={estilos.modalDescricao}>Deseja realmente encerrar sua sessão? Você poderá entrar novamente usando seu e-mail e senha.</p>
            {erroLogout && <p className={estilos.erro} role="alert">{erroLogout}</p>}
            <button type="button" className={estilos.botaoSair} onClick={sair} disabled={saindo} autoFocus>
              <MdLogout size={20} aria-hidden="true" />
              {saindo ? 'Saindo...' : 'Sim, sair da conta'}
            </button>
            <button type="button" className={estilos.botaoCancelar} onClick={cancelarSaida} disabled={saindo}>
              Continuar no DigiWay
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
