import estilos from './Carregamento.module.css'

export function Carregamento() {
  return (
    <div className={estilos.conteiner} role="status" aria-live="polite">
      <div className={estilos.spinner} aria-hidden="true" />
      <p>Preparando o DigiWay...</p>
    </div>
  )
}
