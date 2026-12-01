import { Rotas } from './rotas/Rotas'
import { LayoutProvider } from './contextos/LayoutContexto'
import { AcessibilidadeProvider } from './contextos/AcessibilidadeContexto'
import { AutenticacaoProvider } from './contextos/AutenticacaoContexto'

function App() {
  return (
    <AcessibilidadeProvider>
      <AutenticacaoProvider>
        <LayoutProvider>
          <Rotas />
        </LayoutProvider>
      </AutenticacaoProvider>
    </AcessibilidadeProvider>
  )
}

export default App
