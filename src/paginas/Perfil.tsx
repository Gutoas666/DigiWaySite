import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { MdPerson, MdPersonOutline, MdCalendarToday, MdPhone, MdEmail, MdLockOutline, MdVisibility, MdVisibilityOff, MdSave, MdDeleteOutline } from 'react-icons/md'
import { updateProfile } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import estilos from './Perfil.module.css'
import { autenticacao, bancoDados } from '../firebase/Firebase'
import { useAutenticacao } from '../hooks/useAutenticacao'
import { ModalMensagem } from '../componentes/ModalMensagem'
import { ModalConfirmacao } from '../componentes/ModalConfirmacao'
import { useUsuario } from '../hooks/useUsuario'
import { gravarLocal, removerLocal } from '../utilitarios/armazenamento'

type DadosPerfil = { nome: string; nascimento: string; telefone: string; email: string; senha: string }
type CampoPerfil = keyof DadosPerfil

// Formatação dos campos (idêntica ao App).
const formatarNome = (valor: string) => valor.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s'-]/g, '').replace(/\s{2,}/g, ' ').slice(0, 80)

const formatarTelefone = (valor: string) => {
  const numeros = valor.replace(/\D/g, '').slice(0, 11)
  if (!numeros) return ''
  if (numeros.length <= 2) return `(${numeros}`
  if (numeros.length <= 6) return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`
  if (numeros.length <= 10) return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`
  return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`
}

const formatarData = (valor: string) => {
  const numeros = valor.replace(/\D/g, '').slice(0, 8)
  if (numeros.length <= 2) return numeros
  if (numeros.length <= 4) return `${numeros.slice(0, 2)}/${numeros.slice(2)}`
  return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`
}

const formatarEmail = (valor: string) => valor.replace(/\s/g, '').toLowerCase().slice(0, 254)

const validarData = (valor: string) => {
  const r = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor)
  if (!r) return false
  const dia = Number(r[1]), mes = Number(r[2]), ano = Number(r[3])
  const data = new Date(ano, mes - 1, dia)
  return ano >= 1900 && data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia && data <= new Date()
}

const campos = [
  { campo: 'nome', icone: MdPersonOutline, placeholder: 'Nome completo', rotulo: 'Nome completo' },
  { campo: 'nascimento', icone: MdCalendarToday, placeholder: 'Data de nascimento (DD/MM/AAAA)', rotulo: 'Data de nascimento' },
  { campo: 'telefone', icone: MdPhone, placeholder: 'Telefone (DDD + número)', rotulo: 'Telefone' },
  { campo: 'email', icone: MdEmail, placeholder: 'E-mail', rotulo: 'E-mail' },
  { campo: 'senha', icone: MdLockOutline, placeholder: 'Nova senha (opcional)', rotulo: 'Nova senha' },
] as const

export function Perfil() {
  const { usuarioContexto, usuarioAutenticado, alterarAutenticacaoUsuario, excluirAutenticacaoUsuario, reautenticarUsuario, logarContexto } = useAutenticacao()
  const { alterarUsuario, excluirUsuario } = useUsuario()
  const navegacao = useNavigate()

  const [usuario, setUsuario] = useState<DadosPerfil>({ nome: '', nascimento: '', telefone: '', email: '', senha: '' })
  const [desde, setDesde] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [excluindo, setExcluindo] = useState(false)
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [modal, setModal] = useState<{ titulo: string; texto: string } | null>(null)

  // Modal de confirmação: antes de alterar ou excluir, a operação é solicitada e só então executada
  const [confirmacao, setConfirmacao] = useState<{ acao: 'Alterar' | 'Excluir'; titulo: string; texto: string; pedirSenha: boolean } | null>(null)

  const alterarCampo = (campo: CampoPerfil, valor: string) => {
    const formatadores: Record<CampoPerfil, (v: string) => string> = {
      nome: formatarNome, nascimento: formatarData, telefone: formatarTelefone, email: formatarEmail, senha: (v) => v.slice(0, 128),
    }
    setUsuario((anterior) => ({ ...anterior, [campo]: formatadores[campo](valor) }))
  }

  // Carrega o perfil do usuário autenticado (Firestore)
  useEffect(() => {
    let ativo = true
    async function carregarPerfil() {
      const usuarioFirebase = autenticacao.currentUser
      if (!usuarioFirebase) {
        if (ativo) setCarregando(false)
        return
      }
      try {
        const documento = await getDoc(doc(bancoDados, 'usuarios', usuarioFirebase.uid))
        const dados = documento.data()
        if (!ativo) return
        setUsuario({
          nome: formatarNome(dados?.nome ?? usuarioContexto?.nome ?? usuarioFirebase.displayName ?? ''),
          nascimento: formatarData(dados?.nascimento ?? ''),
          telefone: formatarTelefone(dados?.telefone ?? ''),
          email: formatarEmail(usuarioFirebase.email ?? ''),
          senha: '',
        })
        const criado: string | undefined = dados?.dataCriacao ?? dados?.criadoEm?.toDate?.().toISOString()
        setDesde(criado ? new Date(criado).toLocaleString('pt-BR') : '')
      } catch (erro) {
        console.error('Erro ao carregar perfil:', erro)
        if (ativo) setModal({ titulo: 'Erro', texto: 'Não foi possível carregar os dados do perfil.' })
      } finally {
        if (ativo) setCarregando(false)
      }
    }
    void carregarPerfil()
    return () => { ativo = false }
  }, [usuarioContexto?.nome])

  const validarDados = () => {
    if (usuario.nome.trim().length < 3) return setModal({ titulo: 'Nome inválido', texto: 'Digite um nome com pelo menos 3 caracteres.' }), false
    if (usuario.nascimento && !validarData(usuario.nascimento)) return setModal({ titulo: 'Data inválida', texto: 'Informe uma data de nascimento válida no formato DD/MM/AAAA.' }), false
    const telefone = usuario.telefone.replace(/\D/g, '')
    if (telefone && ![10, 11].includes(telefone.length)) return setModal({ titulo: 'Telefone inválido', texto: 'Digite o DDD e um número de telefone com 10 ou 11 dígitos.' }), false
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(usuario.email)) return setModal({ titulo: 'E-mail inválido', texto: 'Informe um endereço de e-mail válido.' }), false
    if (usuario.senha && usuario.senha.length < 6) return setModal({ titulo: 'Senha inválida', texto: 'A nova senha deve possuir pelo menos 6 caracteres.' }), false
    return true
  }

  // Solicita confirmação para a alteração
  const solicitarAlteracao = (evento: FormEvent) => {
    evento.preventDefault()
    if (salvando || excluindo || carregando || !validarDados()) return
    const usuarioFirebase = usuarioAutenticado()
    if (!usuarioFirebase) return setModal({ titulo: 'Erro', texto: 'Você precisa estar conectado.' })
    // Trocar e-mail ou senha exige a senha atual (reautenticação)
    const mudouCredencial = usuario.email.trim() !== usuarioFirebase.email || Boolean(usuario.senha)
    setConfirmacao({
      acao: 'Alterar',
      titulo: 'Confirmar alteração',
      texto: 'Tem certeza de que deseja salvar as alterações no seu perfil?',
      pedirSenha: mudouCredencial,
    })
  }

  // Solicita confirmação para a exclusão
  const solicitarExclusao = () => {
    if (salvando || excluindo || carregando) return
    setConfirmacao({
      acao: 'Excluir',
      titulo: 'Excluir conta',
      texto: 'Tem certeza de que deseja excluir permanentemente sua conta? Essa ação não pode ser desfeita.',
      pedirSenha: true,
    })
  }

  const atualizarUsuario = async (senhaAtual: string) => {
    const usuarioFirebase = usuarioAutenticado()
    if (!usuarioFirebase) return setModal({ titulo: 'Erro', texto: 'Sessão expirada ou usuário não identificado. Faça login novamente.' })

    setSalvando(true)
    try {
      const nome = usuario.nome.trim()
      const email = usuario.email.trim()
      const mudouCredencial = email !== usuarioFirebase.email || Boolean(usuario.senha)

      // 1. Authentication (e-mail e/ou senha)
      if (mudouCredencial) {
        const retornoAuth = await alterarAutenticacaoUsuario(usuarioFirebase, usuarioFirebase.email ?? '', senhaAtual, email, usuario.senha)
        if (retornoAuth !== 'sucesso') return setModal({ titulo: 'Falha ao alterar credenciais', texto: retornoAuth })
      }
      if (nome !== usuarioFirebase.displayName) await updateProfile(usuarioFirebase, { displayName: nome })

      // 2. Firestore
      const retornoFirestore = await alterarUsuario({
        codigo: usuarioFirebase.uid, nome, email, senha: '', permissao: 'usuario',
        telefone: usuario.telefone.replace(/\D/g, ''), nascimento: usuario.nascimento,
      })
      if (retornoFirestore !== 'sucesso') return setModal({ titulo: 'Falha ao alterar dados', texto: retornoFirestore })

      // 3. Contexto da aplicação
      if (usuarioContexto) await logarContexto({ ...usuarioContexto, nome, email })
      setUsuario((anterior) => ({ ...anterior, senha: '' }))
      setModal({ titulo: 'Perfil atualizado', texto: `Informações salvas com sucesso, ${nome}!` })
    } catch (erro) {
      console.error('Erro ao atualizar perfil:', erro)
      setModal({ titulo: 'Erro ao salvar', texto: 'Erro inesperado ao alterar o perfil. Verifique sua conexão e tente novamente.' })
    } finally {
      setSalvando(false)
    }
  }

  const removerUsuario = async (senhaAtual: string) => {
    const usuarioFirebase = usuarioAutenticado()
    if (!usuarioFirebase) return setModal({ titulo: 'Erro', texto: 'Sessão expirada ou usuário não identificado. Faça login novamente.' })

    setExcluindo(true)
    try {
      const email = usuarioFirebase.email ?? ''

      // 1. Confirma a senha antes de apagar qualquer dado
      const retornoSenha = await reautenticarUsuario(usuarioFirebase, email, senhaAtual)
      if (retornoSenha !== 'sucesso') return setModal({ titulo: 'Não foi possível excluir', texto: retornoSenha })

      // 2. Firestore primeiro (as regras exigem usuário autenticado)
      const retornoFirestore = await excluirUsuario(usuarioFirebase.uid)
      if (retornoFirestore !== 'sucesso') return setModal({ titulo: 'Erro ao excluir perfil', texto: retornoFirestore })

      // 3. Authentication
      const retornoAuth = await excluirAutenticacaoUsuario(usuarioFirebase, email, senhaAtual)
      if (retornoAuth !== 'sucesso') return setModal({ titulo: 'Falha ao excluir credenciais', texto: retornoAuth })

      // Sem sessão, a área privada é fechada: o aviso é exibido na tela de login.
      removerLocal(`@digiway:progressoCursos:${usuarioFirebase.uid}`)
      gravarLocal('@digiway:aviso', 'Sua conta foi excluída com sucesso.')
      navegacao('/', { replace: true })
    } catch (erro) {
      console.error('Erro ao excluir conta:', erro)
      setModal({ titulo: 'Erro ao excluir', texto: 'Erro inesperado ao excluir a conta.' })
    } finally {
      setExcluindo(false)
    }
  }

  // Executa a "ação pendente" (alteração ou exclusão) já confirmada
  const executarAcaoConfirmada = async (senhaAtual: string) => {
    const acao = confirmacao?.acao
    setConfirmacao(null)
    if (acao === 'Alterar') await atualizarUsuario(senhaAtual)
    else if (acao === 'Excluir') await removerUsuario(senhaAtual)
  }

  return (
    <div className={estilos.conteiner}>
      <div className={estilos.cabecalho}>
        <div className={estilos.avatar}><MdPerson size={45} aria-hidden="true" /></div>
        <p className={estilos.rotulo}>MEU PERFIL</p>
        <h2 className={estilos.titulo}>Atualize suas informações</h2>
        <p className={estilos.subtitulo}>Mantenha seus dados organizados e prontos para usar no DigiWay.</p>
      </div>

      {carregando ? (
        <p className={estilos.carregando} role="status">Carregando seus dados...</p>
      ) : (
        <form className={estilos.formulario} onSubmit={solicitarAlteracao} noValidate>
          {campos.map((item) => {
            const senha = item.campo === 'senha'
            const Icone = item.icone
            return (
              <div className={estilos.campoCaixa} key={item.campo}>
                <Icone size={20} aria-hidden="true" />
                <input
                  className={estilos.campo}
                  aria-label={item.rotulo}
                  placeholder={item.placeholder}
                  value={usuario[item.campo]}
                  onChange={(e) => alterarCampo(item.campo, e.target.value)}
                  disabled={salvando || excluindo}
                  type={senha ? (mostrarSenha ? 'text' : 'password') : item.campo === 'email' ? 'email' : item.campo === 'telefone' ? 'tel' : 'text'}
                  inputMode={item.campo === 'telefone' || item.campo === 'nascimento' ? 'numeric' : undefined}
                  maxLength={item.campo === 'telefone' ? 15 : item.campo === 'nascimento' ? 10 : item.campo === 'nome' ? 80 : item.campo === 'email' ? 254 : 128}
                  autoComplete={item.campo === 'email' ? 'email' : item.campo === 'telefone' ? 'tel' : senha ? 'new-password' : 'off'}
                />
                {senha && (
                  <button type="button" className={estilos.olho} onClick={() => setMostrarSenha(!mostrarSenha)} aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}>
                    {mostrarSenha ? <MdVisibilityOff size={22} /> : <MdVisibility size={22} />}
                  </button>
                )}
              </div>
            )
          })}

          <p className={estilos.ajudaSenha}>Deixe a senha em branco para manter a atual. Para trocar e-mail ou senha, será pedida sua senha atual.</p>
          {desde && <p className={estilos.desde}>Conta criada em: {desde}</p>}

          <button className={estilos.botao} type="submit" disabled={salvando || excluindo} aria-busy={salvando}>
            {salvando ? 'Alterando...' : <>Salvar alterações <MdSave size={21} aria-hidden="true" /></>}
          </button>

          <button className={estilos.botaoExcluir} type="button" onClick={solicitarExclusao} disabled={salvando || excluindo} aria-busy={excluindo}>
            <MdDeleteOutline size={21} aria-hidden="true" />
            {excluindo ? 'Excluindo...' : 'Excluir minha conta'}
          </button>
        </form>
      )}

      <ModalConfirmacao
        exibir={confirmacao !== null}
        titulo={confirmacao?.titulo ?? ''}
        texto={confirmacao?.texto ?? ''}
        pedirSenha={confirmacao?.pedirSenha}
        perigo={confirmacao?.acao === 'Excluir'}
        rotuloConfirmar={confirmacao?.acao === 'Excluir' ? 'Excluir conta' : 'Confirmar'}
        confirmar={executarAcaoConfirmada}
        cancelar={() => setConfirmacao(null)}
      />

      <ModalMensagem exibir={modal !== null} titulo={modal?.titulo ?? ''} texto={modal?.texto ?? ''} ocultar={() => setModal(null)} />
    </div>
  )
}
