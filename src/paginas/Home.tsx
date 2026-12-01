import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MdMenuBook, MdArrowForward, MdAutoStories, MdPlayArrow, MdSchool, MdCheckCircleOutline, MdWorkspacePremium, MdChevronRight, MdPersonOutline } from 'react-icons/md'
import estilos from './Home.module.css'
import { useAutenticacao } from '../hooks/useAutenticacao'
import { lerProgresso, type ProgressoCursos } from '../utilitarios/progressoCursos'
import { CURSOS } from '../constantes/CatalogoCursos'

export function Home() {
  const { usuarioContexto } = useAutenticacao()
  const navegacao = useNavigate()

  // O progresso fica no navegador, então é lido de forma síncrona.
  const [dados] = useState<ProgressoCursos>(() => lerProgresso())

  const emAndamento = CURSOS.filter((c) => {
    const qtd = dados.aulasConcluidas[c.id] ?? 0
    return qtd > 0 && qtd < c.aulas.length
  })
  const ultimo = CURSOS.find((c) => c.id === dados.ultimoCursoId)
  const cursoAtual = ultimo && (dados.aulasConcluidas[ultimo.id] ?? 0) < ultimo.aulas.length ? ultimo : emAndamento[0] ?? null
  const concluidos = CURSOS.filter((c) => (dados.aulasConcluidas[c.id] ?? 0) >= c.aulas.length).length
  const aulasFeitas = CURSOS.reduce((total, c) => total + Math.min(c.aulas.length, dados.aulasConcluidas[c.id] ?? 0), 0)
  const nome = (usuarioContexto?.nome || usuarioContexto?.email?.split('@')[0] || 'estudante').trim().split(' ')[0]

  const irParaCurso = (id: number) => navegacao(`/principal/cursos?continuar=${id}`)

  const feitas = cursoAtual ? dados.aulasConcluidas[cursoAtual.id] ?? 0 : 0
  const percentual = cursoAtual ? Math.round((feitas / cursoAtual.aulas.length) * 100) : 0

  return (
    <div className={estilos.pagina}>
      <section className={estilos.hero}>
        <div className={estilos.interno}>
          <p className={estilos.rotulo}>BEM-VINDO AO DIGIWAY</p>
          <h2 className={estilos.titulo}>Olá, {nome}!</h2>
          <p className={estilos.descricao}>Cada passo conta. Continue aprendendo a usar a tecnologia com mais confiança.</p>
          <button type="button" className={estilos.botaoHero} onClick={() => navegacao('/principal/cursos')}>
            <MdMenuBook size={20} aria-hidden="true" />
            Explorar cursos
            <MdArrowForward size={18} aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className={estilos.secao}>
        <h3 className={estilos.secaoTitulo}>Continuar aprendendo</h3>
        {cursoAtual ? (
          <div className={estilos.cursoCard}>
            <div className={estilos.cursoCabecalho}>
              <div className={estilos.iconeCurso}><MdAutoStories size={26} aria-hidden="true" /></div>
              <div>
                <p className={estilos.cursoCategoria}>{cursoAtual.categoria} · {cursoAtual.nivel}</p>
                <p className={estilos.cursoTitulo}>{cursoAtual.titulo}</p>
              </div>
            </div>
            <p className={estilos.proxima}>Próxima aula: {cursoAtual.aulas[feitas]?.titulo ?? 'Revisar conteúdo'}</p>
            <div className={estilos.progressoTopo}>
              <span>{feitas} de {cursoAtual.aulas.length} aulas</span>
              <span>{percentual}%</span>
            </div>
            <div className={estilos.trilha} role="progressbar" aria-valuenow={percentual} aria-valuemin={0} aria-valuemax={100}>
              <div className={estilos.preenchimento} style={{ width: `${percentual}%` }} />
            </div>
            <button type="button" className={estilos.botaoContinuar} onClick={() => irParaCurso(cursoAtual.id)} aria-label={`Continuar curso ${cursoAtual.titulo}`}>
              <MdPlayArrow size={22} aria-hidden="true" />
              Continuar de onde parei
            </button>
          </div>
        ) : (
          <div className={estilos.vazio}>
            <MdSchool size={32} aria-hidden="true" />
            <p className={estilos.vazioTitulo}>Seu aprendizado começa aqui</p>
            <p className={estilos.ajuda}>Escolha um curso e marque suas aulas concluídas. Ele aparecerá aqui para você continuar depois.</p>
            <button type="button" className={estilos.link} onClick={() => navegacao('/principal/cursos')}>
              Escolher um curso <MdArrowForward size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </section>

      <section className={estilos.secao}>
        <h3 className={estilos.secaoTitulo}>Seu aprendizado em números</h3>
        <div className={estilos.numeros}>
          <div className={estilos.numeroCard}><MdMenuBook size={23} aria-hidden="true" /><span className={estilos.numero}>{CURSOS.length}</span><span className={estilos.numeroRotulo}>Cursos disponíveis</span></div>
          <div className={estilos.numeroCard}><MdCheckCircleOutline size={23} aria-hidden="true" /><span className={estilos.numero}>{aulasFeitas}</span><span className={estilos.numeroRotulo}>Aulas concluídas</span></div>
          <div className={estilos.numeroCard}><MdWorkspacePremium size={23} aria-hidden="true" /><span className={estilos.numero}>{concluidos}</span><span className={estilos.numeroRotulo}>Cursos finalizados</span></div>
        </div>
      </section>

      <section className={estilos.secao}>
        <h3 className={estilos.secaoTitulo}>Acesso rápido</h3>
        <div className={estilos.atalhos}>
          <button type="button" className={estilos.atalho} onClick={() => navegacao('/principal/cursos')}>
            <MdSchool size={24} aria-hidden="true" />
            <span className={estilos.atalhoTexto}><span className={estilos.atalhoTitulo}>Todos os cursos</span><span className={estilos.ajuda}>Aprenda com aulas, atividades e questionários.</span></span>
            <MdChevronRight size={24} aria-hidden="true" />
          </button>
          <button type="button" className={estilos.atalho} onClick={() => navegacao('/principal/perfil')}>
            <MdPersonOutline size={24} aria-hidden="true" />
            <span className={estilos.atalhoTexto}><span className={estilos.atalhoTitulo}>Meu perfil</span><span className={estilos.ajuda}>Confira seus dados e informações.</span></span>
            <MdChevronRight size={24} aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  )
}
