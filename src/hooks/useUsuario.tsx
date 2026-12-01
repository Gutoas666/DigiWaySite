import {
  criarUsuarioFirestore,
  alterarUsuarioFirestore,
  excluirUsuarioFirestore,
} from '../firebase/UsuarioFirestore'
import { type UsuarioTipo } from '../tipos/Usuario'

// As funções de manipulação de usuários no Firestore são disponibilizadas como um Custom Hook
export function useUsuario() {
  const criarUsuario = (dadosUsuario: UsuarioTipo): Promise<string> => criarUsuarioFirestore(dadosUsuario)

  const alterarUsuario = (dadosUsuario: UsuarioTipo): Promise<string> => alterarUsuarioFirestore(dadosUsuario)

  const excluirUsuario = (codigoUsuario: string): Promise<string> => excluirUsuarioFirestore(codigoUsuario)

  return { criarUsuario, alterarUsuario, excluirUsuario }
}
