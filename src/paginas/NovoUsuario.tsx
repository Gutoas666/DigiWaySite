import { useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { MdPersonAddAlt1, MdPersonOutline, MdEmail, MdLockOutline, MdVerifiedUser, MdVisibility, MdVisibilityOff, MdCheckCircle, MdCheckCircleOutline, MdErrorOutline, MdArrowBack } from 'react-icons/md'
import estilos from './NovoUsuario.module.css'
import logo from '../assets/imagens/image.png'
import { useAutenticacao } from '../hooks/useAutenticacao'
import { ModalMensagem } from '../componentes/ModalMensagem'
import { AcessibilidadePainel } from '../componentes/AcessibilidadePainel'

const traduzirErro = (erro: string) => {
  if (erro.includes('auth/email-already-in-use')) return 'Este e-mail já está cadastrado. Faça login para continuar.'
  if (erro.includes('auth/invalid-email')) return 'O endereço de e-mail informado é inválido.'
  if (erro.includes('auth/weak-password')) return 'A senha informada é muito fraca.'
  if (erro.includes('auth/network-request-failed')) return 'Não foi possível conectar ao Firebase. Verifique sua internet.'
  if (erro.includes('auth/too-many-requests')) return 'Muitas tentativas de cadastro. Tente novamente mais tarde.'
  if (erro.includes('auth/operation-not-allowed')) return 'O cadastro por e-mail e senha não está habilitado no Firebase.'
  if (erro.includes('permission-denied')) return 'O Firebase não permitiu salvar os dados. Verifique as regras do Firestore.'
  if (erro.includes('auth/invalid-api-key') || erro.includes('auth/api-key-not-valid')) return 'Erro na configuração do Firebase. Verifique sua API Key.'
  return erro || 'Não foi possível concluir o cadastro.'
}

export function NovoUsuario() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false)
  const [cadastrando, setCadastrando] = useState(false)
  const [modal, setModal] = useState<{ titulo: string; texto: string; sucesso?: boolean } | null>(null)
  const cadastroEmAndamento = useRef(false)

  const navegacao = useNavigate()
  const { criarAutenticacaoUsuario } = useAutenticacao()

  const formatarNome = (v: string) => setNome(v.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s'-]/g, '').replace(/\s{2,}/g, ' ').slice(0, 80))
  const formatarEmail = (v: string) => setEmail(v.replace(/\s/g, '').toLowerCase().slice(0, 254))

  // Força da senha (mesmo critério do App).
  let forcaSenha = 0
  if (senha) {
    if (senha.length >= 8) forcaSenha++
    if (/[a-z]/.test(senha) && /[A-Z]/.test(senha)) forcaSenha++
    if (/\d/.test(senha)) forcaSenha++
    if (/[^A-Za-z0-9]/.test(senha)) forcaSenha++
  }
  const descricaoForca = !senha ? '' : forcaSenha <= 1 ? 'Senha fraca' : forcaSenha === 2 ? 'Senha razoável' : forcaSenha === 3 ? 'Senha boa' : 'Senha forte'
  const corForca = forcaSenha <= 1 ? '#D9534F' : forcaSenha === 2 ? '#E6A23C' : '#248A5B'
  const senhasIguais = senha === confirmarSenha

  const validarCampos = () => {
    if (nome.trim().length < 3) return setModal({ titulo: 'Nome inválido', texto: 'Informe seu nome com pelo menos 3 caracteres.' }), false
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setModal({ titulo: 'E-mail inválido', texto: 'Digite um endereço de e-mail válido.' }), false
    if (senha.length < 8) return setModal({ titulo: 'Senha inválida', texto: 'Sua senha deve possuir pelo menos 8 caracteres.' }), false
    if (senha.length > 128) return setModal({ titulo: 'Senha inválida', texto: 'A senha ultrapassou o limite permitido.' }), false
    if (!senhasIguais) return setModal({ titulo: 'Senhas diferentes', texto: 'A senha e a confirmação precisam ser iguais.' }), false
    return true
  }

  const salvar = async (evento: FormEvent) => {
    evento.preventDefault()
    if (cadastroEmAndamento.current || !validarCampos()) return
    cadastroEmAndamento.current = true
    setCadastrando(true)
    try {
      // Cria o usuário, salva o perfil no Firestore e encerra a sessão.
      const retorno = await criarAutenticacaoUsuario(email.trim().toLowerCase(), senha, nome.trim())
      if (retorno !== 'sucesso') {
        setModal({ titulo: 'Erro no cadastro', texto: traduzirErro(String(retorno)) })
        return
      }
      setSenha('')
      setConfirmarSenha('')
      setMostrarSenha(false)
      setMostrarConfirmacao(false)
      setModal({
        titulo: 'Cadastro realizado com sucesso!',
        texto: `Bem-vindo ao DigiWay, ${nome.trim()}!\n\nSua conta foi criada com sucesso.\n\nFaça login para começar sua jornada de aprendizado.`,
        sucesso: true,
      })
    } catch (erro) {
      console.error('[DigiWay] Erro no cadastro:', erro)
      setModal({ titulo: 'Erro ao cadastrar', texto: traduzirErro(erro instanceof Error ? erro.message : String(erro)) })
    } finally {
      cadastroEmAndamento.current = false
      setCadastrando(false)
    }
  }

  const fecharModal = () => {
    const sucesso = modal?.sucesso
    setModal(null)
    if (sucesso) navegacao('/', { replace: true })
  }

  const olho = (visivel: boolean, alternar: () => void, rotulo: string) => (
    <button type="button" className={estilos.olho} onClick={alternar} aria-label={visivel ? `Ocultar ${rotulo}` : `Mostrar ${rotulo}`}>
      {visivel ? <MdVisibilityOff size={22} /> : <MdVisibility size={22} />}
    </button>
  )

  return (
    <div className={estilos.conteiner}>
      <div className={estilos.acessibilidade}><AcessibilidadePainel /></div>

      <div className={estilos.card}>
        <div className={estilos.logoCaixa}><img className={estilos.logo} src={logo} alt="Logotipo do DigiWay" /></div>
        <div className={estilos.icone}><MdPersonAddAlt1 size={34} aria-hidden="true" /></div>
        <h1 className={estilos.titulo}>Criar uma conta</h1>
        <p className={estilos.subtitulo}>Comece sua jornada digital com o DigiWay. Aprenda no seu ritmo e acompanhe seu progresso.</p>

        <form className={estilos.formulario} onSubmit={salvar} noValidate>
          <label className={estilos.label} htmlFor="cad-nome">Nome completo</label>
          <div className={estilos.campoCaixa}>
            <MdPersonOutline size={21} aria-hidden="true" />
            <input id="cad-nome" className={estilos.campo} placeholder="Digite seu nome completo" value={nome} onChange={(e) => formatarNome(e.target.value)} autoComplete="name" maxLength={80} disabled={cadastrando} />
          </div>

          <label className={estilos.label} htmlFor="cad-email">E-mail</label>
          <div className={estilos.campoCaixa}>
            <MdEmail size={21} aria-hidden="true" />
            <input id="cad-email" className={estilos.campo} type="email" inputMode="email" placeholder="Digite seu e-mail" value={email} onChange={(e) => formatarEmail(e.target.value)} autoComplete="email" maxLength={254} disabled={cadastrando} />
          </div>

          <label className={estilos.label} htmlFor="cad-senha">Senha</label>
          <div className={estilos.campoCaixa}>
            <MdLockOutline size={21} aria-hidden="true" />
            <input id="cad-senha" className={estilos.campo} type={mostrarSenha ? 'text' : 'password'} placeholder="Crie sua senha" value={senha} onChange={(e) => setSenha(e.target.value)} autoComplete="new-password" maxLength={128} disabled={cadastrando} />
            {olho(mostrarSenha, () => setMostrarSenha(!mostrarSenha), 'senha')}
          </div>

          {senha.length > 0 && (
            <div>
              <div className={estilos.forcaBarras}>
                {[1, 2, 3, 4].map((nivel) => (
                  <div key={nivel} className={estilos.forcaBarra} style={nivel <= Math.max(1, forcaSenha) ? { background: corForca } : undefined} />
                ))}
              </div>
              <p className={estilos.forcaTexto} style={{ color: corForca }}>{descricaoForca}</p>
            </div>
          )}
          <p className={estilos.dica}>Use pelo menos 8 caracteres. Prefira uma senha longa e diferente das utilizadas em outros sites e aplicativos.</p>

          <label className={estilos.label} htmlFor="cad-confirma">Confirmar senha</label>
          <div className={estilos.campoCaixa}>
            <MdVerifiedUser size={21} aria-hidden="true" />
            <input id="cad-confirma" className={estilos.campo} type={mostrarConfirmacao ? 'text' : 'password'} placeholder="Digite a senha novamente" value={confirmarSenha} onChange={(e) => setConfirmarSenha(e.target.value)} autoComplete="new-password" maxLength={128} disabled={cadastrando} />
            {olho(mostrarConfirmacao, () => setMostrarConfirmacao(!mostrarConfirmacao), 'confirmação')}
          </div>

          {confirmarSenha.length > 0 && (
            <p className={estilos.validacao} style={{ color: senhasIguais ? '#248A5B' : '#D9534F' }} role="status">
              {senhasIguais ? <MdCheckCircle size={17} /> : <MdErrorOutline size={17} />}
              {senhasIguais ? 'As senhas são iguais' : 'As senhas não coincidem'}
            </p>
          )}

          <button className={estilos.botao} type="submit" disabled={cadastrando} aria-busy={cadastrando}>
            {cadastrando ? 'Cadastrando...' : <>Criar minha conta <MdCheckCircleOutline size={21} aria-hidden="true" /></>}
          </button>

          <button type="button" className={estilos.criar} onClick={() => navegacao('/', { replace: true })} disabled={cadastrando} style={{ marginTop: 12 }}>
            <MdArrowBack size={19} aria-hidden="true" />
            Já tenho uma conta
          </button>
        </form>
      </div>

      <p className={estilos.rodape}>DigiWay · Inclusão Digital</p>

      <ModalMensagem exibir={modal !== null} titulo={modal?.titulo ?? ''} texto={modal?.texto ?? ''} rotuloBotao={modal?.sucesso ? 'Ir para o Login' : 'Fechar'} ocultar={fecharModal} />
    </div>
  )
}
