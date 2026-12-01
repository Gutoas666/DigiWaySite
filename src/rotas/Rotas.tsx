import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { Login } from '../paginas/Login'
import { NovoUsuario } from '../paginas/NovoUsuario'
import { Principal } from '../componentes/layout/Principal'
import { Home } from '../paginas/Home'
import { Cursos } from '../paginas/Cursos'
import { Perfil } from '../paginas/Perfil'
import { Sobre } from '../paginas/Sobre'
import { Carregamento } from '../componentes/Carregamento'
import { useAutenticacao } from '../hooks/useAutenticacao'

// Rotas privadas: sem sessão, volta para o login.
function RotaPrivada() {
  const { usuarioContexto, carregando } = useAutenticacao()
  if (carregando) return <Carregamento />
  if (!usuarioContexto) return <Navigate to="/" replace />
  return <Outlet />
}

// Rotas públicas (login e cadastro): com sessão, vai para o início.
function RotaPublica() {
  const { usuarioContexto, carregando } = useAutenticacao()
  if (carregando) return <Carregamento />
  if (usuarioContexto) return <Navigate to="/principal/home" replace />
  return <Outlet />
}

export function Rotas() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RotaPublica />}>
          <Route path="/" element={<Login />} />
          <Route path="/usuario" element={<NovoUsuario />} />
        </Route>

        <Route element={<RotaPrivada />}>
          <Route path="/principal" element={<Principal />}>
            <Route index element={<Navigate to="home" replace />} />
            <Route path="home" element={<Home />} />
            <Route path="cursos" element={<Cursos />} />
            <Route path="perfil" element={<Perfil />} />
            <Route path="sobre" element={<Sobre />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
