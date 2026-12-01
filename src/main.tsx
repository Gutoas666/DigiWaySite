import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './global.css'

const root = document.getElementById('root')

async function iniciar() {
  if (!root) {
    console.error("Elemento 'root' não encontrado no DOM.")
    return
  }

  try {
    // Importação dinâmica: se a configuração do Firebase estiver incompleta,
    // exibimos um aviso em vez de uma tela em branco.
    const { default: App } = await import('./App.tsx')
    createRoot(root).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  } catch (erro) {
    console.error(erro)
    const { ErroInicializacao } = await import('./componentes/ErroInicializacao')
    createRoot(root).render(<ErroInicializacao mensagem={erro instanceof Error ? erro.message : String(erro)} />)
  }
}

void iniciar()
