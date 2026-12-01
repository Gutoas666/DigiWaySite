import { autenticacao } from '../firebase/Firebase'
import { lerLocal, gravarLocal } from './armazenamento'

export type ProgressoCursos = {
  aulasConcluidas: Record<number, number>
  atividadesConcluidas: Record<string, boolean>
  respostas: Record<string, number>
  ultimoCursoId: number | null
}

const vazio = (): ProgressoCursos => ({
  aulasConcluidas: {},
  atividadesConcluidas: {},
  respostas: {},
  ultimoCursoId: null,
})

// Isola o progresso por usuário no mesmo navegador.
function chave() {
  const uid = autenticacao.currentUser?.uid ?? 'visitante'
  return `@digiway:progressoCursos:${uid}`
}

export function lerProgresso(): ProgressoCursos {
  const registro = lerLocal(chave())
  if (!registro) return vazio()
  try {
    const dados = JSON.parse(registro) as Partial<ProgressoCursos>
    return {
      aulasConcluidas: dados.aulasConcluidas ?? {},
      atividadesConcluidas: dados.atividadesConcluidas ?? {},
      respostas: dados.respostas ?? {},
      ultimoCursoId: dados.ultimoCursoId ?? null,
    }
  } catch {
    return vazio()
  }
}

export function atualizarProgresso(
  atualizacao: (anterior: ProgressoCursos) => ProgressoCursos,
) {
  gravarLocal(chave(), JSON.stringify(atualizacao(lerProgresso())))
}
