/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, type ReactNode } from 'react'

interface LayoutTipoContexto {
  menuAbertoContexto: boolean
  setMenuAbertoContexto: (menu: boolean) => void
}

export const LayoutContexto = createContext<LayoutTipoContexto>({
  menuAbertoContexto: false,
  setMenuAbertoContexto: () => {},
})

export const LayoutProvider = ({ children }: { children: ReactNode }) => {
  const [menuAbertoContexto, setMenuAbertoContexto] = useState(false)

  return (
    <LayoutContexto.Provider value={{ menuAbertoContexto, setMenuAbertoContexto }}>
      {children}
    </LayoutContexto.Provider>
  )
}
