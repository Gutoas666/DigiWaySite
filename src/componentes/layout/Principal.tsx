import { Outlet } from 'react-router-dom'
import estilos from './Principal.module.css'
import { Cabecalho } from './Cabecalho'
import { Menu } from './Menu'
import { Rodape } from './Rodape'

export function Principal() {
  return (
    <div className={estilos.gridConteiner}>
      <Cabecalho />
      <Menu />
      <main className={estilos.conteudo}>
        <Outlet />
      </main>
      <Rodape />
    </div>
  )
}
