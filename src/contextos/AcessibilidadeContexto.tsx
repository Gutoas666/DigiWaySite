/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { lerLocal, gravarLocal } from '../utilitarios/armazenamento'

type NivelTexto = 'normal' | 'grande' | 'muitoGrande'

interface AcessibilidadeContextoTipo {
  nivelTexto: NivelTexto
  altoContraste: boolean
  reduzirMovimento: boolean
  textoMaior: boolean
  alternarTextoMaior: () => void
  alternarAltoContraste: () => void
  alternarReducaoMovimento: () => void
}

const STORAGE_KEY = '@digiway_acessibilidade'

const Contexto = createContext<AcessibilidadeContextoTipo | null>(null)

function lerPreferencias() {
  const bruto = lerLocal(STORAGE_KEY)
  if (!bruto) return null
  try {
    return JSON.parse(bruto)
  } catch {
    return null
  }
}

export function AcessibilidadeProvider({ children }: { children: ReactNode }) {
  const [salvo] = useState(lerPreferencias)
  const [nivelTexto, setNivelTexto] = useState<NivelTexto>(salvo?.nivelTexto ?? 'normal')
  const [altoContraste, setAltoContraste] = useState(Boolean(salvo?.altoContraste))
  const [reduzirMovimento, setReduzirMovimento] = useState(Boolean(salvo?.reduzirMovimento))

  // Persiste as preferências e aplica no documento (usado pelo global.css).
  useEffect(() => {
    gravarLocal(STORAGE_KEY, JSON.stringify({ nivelTexto, altoContraste, reduzirMovimento }))
    const raiz = document.documentElement
    raiz.dataset.texto = nivelTexto
    raiz.dataset.contraste = altoContraste ? 'alto' : 'normal'
    raiz.dataset.movimento = reduzirMovimento ? 'reduzido' : 'normal'
  }, [nivelTexto, altoContraste, reduzirMovimento])

  const value = useMemo(
    () => ({
      nivelTexto,
      altoContraste,
      reduzirMovimento,
      textoMaior: nivelTexto !== 'normal',
      alternarTextoMaior: () =>
        setNivelTexto((atual) => (atual === 'normal' ? 'grande' : atual === 'grande' ? 'muitoGrande' : 'normal')),
      alternarAltoContraste: () => setAltoContraste((atual) => !atual),
      alternarReducaoMovimento: () => setReduzirMovimento((atual) => !atual),
    }),
    [nivelTexto, altoContraste, reduzirMovimento],
  )

  return <Contexto.Provider value={value}>{children}</Contexto.Provider>
}

export function useAcessibilidade() {
  const contexto = useContext(Contexto)
  if (!contexto) throw new Error('useAcessibilidade deve ser usado dentro de AcessibilidadeProvider')
  return contexto
}
