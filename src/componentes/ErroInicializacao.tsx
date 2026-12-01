import { MdErrorOutline } from 'react-icons/md'

export function ErroInicializacao({ mensagem }: { mensagem: string }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 30, textAlign: 'center', background: '#A8CAFF', color: '#5C2E7C', fontFamily: 'sans-serif' }}>
      <MdErrorOutline size={44} />
      <p>Não foi possível carregar os recursos do DigiWay.</p>
      <p style={{ fontSize: 14 }}>{mensagem}</p>
    </div>
  )
}
