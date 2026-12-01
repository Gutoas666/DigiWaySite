import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { MdEmail, MdLockOutline, MdVisibility, MdVisibilityOff, MdArrowForward, MdPersonAddAlt1, MdSchool } from 'react-icons/md'
import estilos from './Login.module.css'
import logo from '../assets/imagens/image.png'
import { useAutenticacao } from '../hooks/useAutenticacao'
import { ModalMensagem } from '../componentes/ModalMensagem'
import { AcessibilidadePainel } from '../componentes/AcessibilidadePainel'
import { lerLocal, removerLocal } from '../utilitarios/armazenamento'

// Traduz os principais erros de autenticação (mesmos textos do App).
const traduzirErro = (mensagem: string) => {
  if (['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found', 'auth/invalid-login-credentials'].some((c) => mensagem.includes(c))) {
    return 'E-mail ou senha incorretos.'
  }
  if (mensagem.includes('auth/network-request-failed')) return 'Não foi possível conectar. Verifique sua internet.'
  if (mensagem.includes('auth/too-many-requests')) return 'Muitas tentativas de login. Tente novamente mais tarde.'
  if (mensagem.includes('auth/user-disabled')) return 'Esta conta foi desativada.'
  if (mensagem.includes('auth/invalid-api-key') || mensagem.includes('auth/api-key-not-valid')) {
    return 'Erro na configuração do Firebase. Verifique a chave de API.'
  }
  return mensagem || 'Não foi possível entrar. Tente novamente.'
}

export function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [entrando, setEntrando] = useState(false)
  // Aviso deixado por outra tela (ex.: exclusão da conta no Perfil)
  const [modal, setModal] = useState<{ titulo: string; texto: string } | null>(() => {
    const aviso = lerLocal('@digiway:aviso')
    return aviso ? { titulo: 'DigiWay', texto: aviso } : null
  })

  useEffect(() => { removerLocal('@digiway:aviso') }, [])

  const navegacao = useNavigate()
  const { validarUsuario } = useAutenticacao()

  const formatarEmail = (valor: string) => setEmail(valor.replace(/\s/g, '').toLowerCase().slice(0, 254))

  const validarCampos = () => {
    if (!email.trim()) {
      setModal({ titulo: 'Campo obrigatório', texto: 'Informe seu e-mail.' })
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setModal({ titulo: 'E-mail inválido', texto: 'Digite um endereço de e-mail válido.' })
      return false
    }
    if (!senha) {
      setModal({ titulo: 'Campo obrigatório', texto: 'Informe sua senha.' })
      return false
    }
    return true
  }

  const verificarUsuario = async (evento: FormEvent) => {
    evento.preventDefault()
    if (entrando || !validarCampos()) return
    setEntrando(true)
    try {
      const retorno = await validarUsuario(email, senha)
      if (retorno !== 'sucesso') {
        setModal({ titulo: 'Falha de autenticação', texto: traduzirErro(String(retorno)) })
        return
      }
      navegacao('/principal/home', { replace: true })
    } catch (erro) {
      console.error('Erro ao realizar login:', erro)
      setModal({ titulo: 'Erro ao entrar', texto: traduzirErro(erro instanceof Error ? erro.message : '') })
    } finally {
      setEntrando(false)
    }
  }

  return (
    <div className={estilos.conteiner}>
      <div className={estilos.topo}><div className={estilos.orb} /></div>

      <div className={estilos.acessibilidade}><AcessibilidadePainel /></div>

      <div className={estilos.card}>
        <div className={estilos.logoCaixa}><img className={estilos.logo} src={logo} alt="Logotipo do DigiWay" /></div>
        <h1 className={estilos.titulo}>Bem-vindo ao DigiWay</h1>
        <p className={estilos.subtitulo}>Aprenda, pratique e descubra novas possibilidades no mundo digital.</p>

        <form className={estilos.formulario} onSubmit={verificarUsuario} noValidate>
          <label className={estilos.label} htmlFor="login-email">E-mail</label>
          <div className={estilos.campoCaixa}>
            <MdEmail size={21} aria-hidden="true" />
            <input id="login-email" className={estilos.campo} type="email" inputMode="email" placeholder="Digite seu e-mail" value={email} onChange={(e) => formatarEmail(e.target.value)} autoComplete="email" maxLength={254} disabled={entrando} />
          </div>

          <label className={estilos.label} htmlFor="login-senha">Senha</label>
          <div className={estilos.campoCaixa}>
            <MdLockOutline size={21} aria-hidden="true" />
            <input id="login-senha" className={estilos.campo} type={mostrarSenha ? 'text' : 'password'} placeholder="Digite sua senha" value={senha} onChange={(e) => setSenha(e.target.value)} autoComplete="current-password" maxLength={128} disabled={entrando} />
            <button type="button" className={estilos.olho} onClick={() => setMostrarSenha(!mostrarSenha)} aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}>
              {mostrarSenha ? <MdVisibilityOff size={22} /> : <MdVisibility size={22} />}
            </button>
          </div>

          <button className={estilos.botao} type="submit" disabled={entrando} aria-busy={entrando}>
            {entrando ? 'Entrando...' : <>Entrar <MdArrowForward size={21} aria-hidden="true" /></>}
          </button>
        </form>

        <div className={estilos.divisor}>ou</div>

        <button type="button" className={estilos.criar} onClick={() => navegacao('/usuario')} disabled={entrando} style={{ width: '100%' }}>
          <MdPersonAddAlt1 size={21} aria-hidden="true" />
          Criar uma conta
        </button>
      </div>

      <div className={estilos.rodape}>
        <MdSchool size={19} aria-hidden="true" />
        <strong>DigiWay · Inclusão Digital</strong>
        <span>Aprender tecnologia é para todos.</span>
      </div>

      <ModalMensagem exibir={modal !== null} titulo={modal?.titulo ?? ''} texto={modal?.texto ?? ''} ocultar={() => setModal(null)} />
    </div>
  )
}
