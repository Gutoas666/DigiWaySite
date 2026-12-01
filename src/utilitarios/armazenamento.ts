// Acesso seguro ao localStorage (equivalente ao AsyncStorage do App).
export function lerLocal(chave: string): string | null {
  try {
    return localStorage.getItem(chave)
  } catch {
    return null
  }
}

export function gravarLocal(chave: string, valor: string) {
  try {
    localStorage.setItem(chave, valor)
  } catch (erro) {
    console.warn('Armazenamento local indisponível:', erro)
  }
}

export function removerLocal(chave: string) {
  try {
    localStorage.removeItem(chave)
  } catch (erro) {
    console.warn('Não foi possível limpar o armazenamento local:', erro)
  }
}
