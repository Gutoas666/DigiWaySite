import { useContext, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { MdHome, MdAutoStories, MdPersonOutline, MdInfoOutline, MdMenu, MdMenuOpen } from 'react-icons/md'
import estilos from './Menu.module.css'
import { LayoutContexto } from '../../contextos/LayoutContexto'

type Item = { para: string; rotulo: string; descricao: string; icone: ReactNode }

const ITENS: Item[] = [
  { para: '/principal/home', rotulo: 'Início', descricao: 'Página inicial', icone: <MdHome size={26} /> },
  { para: '/principal/cursos', rotulo: 'Cursos', descricao: 'Cursos disponíveis', icone: <MdAutoStories size={26} /> },
  { para: '/principal/perfil', rotulo: 'Perfil', descricao: 'Meu perfil', icone: <MdPersonOutline size={26} /> },
  { para: '/principal/sobre', rotulo: 'Sobre', descricao: 'Sobre o DigiWay', icone: <MdInfoOutline size={26} /> },
]

export function Menu() {
  const { menuAbertoContexto, setMenuAbertoContexto } = useContext(LayoutContexto)

  return (
    <aside className={`${estilos.conteiner} ${menuAbertoContexto ? estilos.aberto : ''}`}>
      <button type="button" className={estilos.botaoMenu} onClick={() => setMenuAbertoContexto(!menuAbertoContexto)} aria-label={menuAbertoContexto ? 'Recolher menu' : 'Expandir menu'} aria-expanded={menuAbertoContexto}>
        {menuAbertoContexto ? <MdMenuOpen size={30} /> : <MdMenu size={30} />}
      </button>

      <nav className={estilos.itemConteiner} aria-label="Navegação principal">
        {ITENS.map((item) => (
          <NavLink
            key={item.para}
            to={item.para}
            aria-label={item.descricao}
            title={item.descricao}
            className={({ isActive }) => `${estilos.item} ${isActive ? estilos.ativo : ''}`}
          >
            <span className={estilos.icone}>{item.icone}</span>
            <span className={estilos.rotulo}>{item.rotulo}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
