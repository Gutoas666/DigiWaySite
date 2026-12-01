import estilos from "./NovoUsuario.module.css";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ModalMensagem } from "../componentes/ModalMensagem";
import { type UsuarioTipo } from "../tipos/Usuario";
import { LayoutContexto } from "../contextos/LayoutContexto";
import { useAutenticacao } from "../hooks/useAutenticacao";

import fundo from "../assets/imagens/estudando.png";
import logo from "../assets/imagens/image.png";

type FormValues = {
  nome: string;
  dataNascimento: string;
  telefone: string;
  email: string;
  senha: string;
  confirmaSenha: string;
};

const loginSchema = z
  .object({
    nome: z
      .string()
      .min(3, { message: "Informe seu nome." })
      .max(25, { message: "Máximo de 25 caracteres." }),

    dataNascimento: z
      .string()
      .min(1, { message: "Informe sua data de nascimento." }),

    telefone: z.string().regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, {
      message: "Informe um telefone válido.",
    }),

    email: z.email({
      message: "Informe um e-mail válido.",
    }),

    senha: z.string().length(6, {
      message: "Informe uma senha com 6 caracteres.",
    }),

    confirmaSenha: z.string().length(6, {
      message: "Informe a mesma senha.",
    }),
  })
  .refine((data) => data.senha === data.confirmaSenha, {
    message: "As senhas não conferem.",
    path: ["confirmaSenha"],
  });

const formatarTelefone = (valor: string): string => {
  const apenasNumeros = valor.replace(/\D/g, "");

  if (apenasNumeros.length <= 2) {
    return apenasNumeros;
  } else if (apenasNumeros.length <= 6) {
    return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2)}`;
  } else if (apenasNumeros.length <= 10) {
    return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2, 6)}-${apenasNumeros.slice(6)}`;
  }

  return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2, 7)}-${apenasNumeros.slice(7, 11)}`;
};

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
      <div>
        <img className={estilos.imagem} src={fundo} alt="Fundo" />
      </div>
      <img className={estilos.logo} src={logo} alt="Logo" />

      <form
        className={estilos.formulario}
        onSubmit={handleSubmit(adicionarUsuario)}
      >
        <h1 className={estilos.subTitulo}>Cadastre-se</h1>

        <input
          {...register("nome")}
          className={estilos.campo}
          placeholder="Nome"
        />
        {errors.nome && (
          <p className={estilos.mensagem}>{errors.nome.message}</p>
        )}

        <input
          {...register("dataNascimento")}
          className={estilos.campo}
          type="date"
        />
        {errors.dataNascimento && (
          <p className={estilos.mensagem}>{errors.dataNascimento.message}</p>
        )}

        <input
          {...register("email")}
          className={estilos.campo}
          placeholder="E-mail"
        />
        {errors.email && (
          <p className={estilos.mensagem}>{errors.email.message}</p>
        )}

        <input
          {...register("telefone")}
          className={estilos.campo}
          placeholder="Telefone"
          type="tel"
          maxLength={15}
          onChange={(e) => {
            const formatado = formatarTelefone(e.target.value);

            setValue("telefone", formatado, {
              shouldValidate: true,
              shouldDirty: true,
            });
          }}
        />
        {errors.telefone && (
          <p className={estilos.mensagem}>{errors.telefone.message}</p>
        )}

        <input
          {...register("senha")}
          className={estilos.campo}
          placeholder="Senha"
          type="password"
        />
        {errors.senha && (
          <p className={estilos.mensagem}>{errors.senha.message}</p>
        )}

        <input
          {...register("confirmaSenha")}
          className={estilos.campo}
          placeholder="Confirmar senha"
          type="password"
        />
        {errors.confirmaSenha && (
          <p className={estilos.mensagem}>{errors.confirmaSenha.message}</p>
        )}

        <button className={estilos.botao} type="submit">
          <FaUserPlus className={estilos.icone} />
          Cadastrar
        </button>
      </form>

      <ModalMensagem
        exibir={modalMensagemVisivel}
        ocultar={ocultarModal}
        titulo={modalMensagemTitulo}
        texto={modalMensagemTexto}
      />
    </div>
  )
}
