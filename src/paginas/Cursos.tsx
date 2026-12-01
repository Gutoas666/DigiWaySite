import { useEffect, useMemo, useState, type ComponentType } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  MdComputer, MdShield, MdWorkOutline, MdApps, MdPhotoLibrary, MdForum, MdPayments, MdFavoriteBorder,
  MdAccountBalance, MdMenuBook, MdAutoAwesome, MdSchool, MdTablet, MdChevronRight, MdPlayLesson, MdSchedule,
  MdClose, MdCheckCircleOutline, MdCheck, MdAssignment, MdQuiz, MdCheckCircle, MdInfo, MdPlayCircleFilled, MdOpenInNew,
} from 'react-icons/md'
import estilos from './Cursos.module.css'

type Curso = {
    id: number
    titulo: string
    categoria: string
    nivel: string
    duracao: string
    descricao: string
}

const cursos: Curso[] = [
    { id: 1, titulo: 'Fundamentos da Informática', categoria: 'Base', nivel: 'Iniciante', duracao: '4 semanas', descricao: 'Aprenda os conceitos básicos de computador, navegador e arquivos.' },
    { id: 2, titulo: 'Navegação Segura na Web', categoria: 'Segurança', nivel: 'Iniciante', duracao: '3 semanas', descricao: 'Entenda como navegar com mais segurança e evitar golpes online.' },
    { id: 3, titulo: 'E-mails e Comunicação Digital', categoria: 'Produtividade', nivel: 'Iniciante', duracao: '4 semanas', descricao: 'Domine e-mails, mensagens e organização digital do dia a dia.' },
    { id: 4, titulo: 'Aplicativos de Mensagem', categoria: 'Aplicativos', nivel: 'Iniciante', duracao: '3 semanas', descricao: 'Use WhatsApp e outros apps para se comunicar com facilidade.' },
    { id: 5, titulo: 'Introdução ao Google Workspace', categoria: 'Produtividade', nivel: 'Básico', duracao: '5 semanas', descricao: 'Conheça documentos, planilhas e ferramentas online do Google.' },
    { id: 6, titulo: 'Trabalhando com Fotos e Imagens', categoria: 'Criatividade', nivel: 'Básico', duracao: '4 semanas', descricao: 'Aprenda a visualizar, editar e organizar imagens com segurança.' },
    { id: 7, titulo: 'Uso de Redes Sociais', categoria: 'Comunicação', nivel: 'Básico', duracao: '3 semanas', descricao: 'Explore redes sociais de forma consciente e prática.' },
    { id: 8, titulo: 'Pagamentos Digitais', categoria: 'Financeiro', nivel: 'Básico', duracao: '4 semanas', descricao: 'Entenda pagamentos online, boletos e transações seguras.' },
    { id: 9, titulo: 'Online Banking para Iniciantes', categoria: 'Financeiro', nivel: 'Básico', duracao: '4 semanas', descricao: 'Aprenda a usar bancos digitais e consultar contas online.' },
    { id: 10, titulo: 'Segurança para Celular', categoria: 'Segurança', nivel: 'Básico', duracao: '3 semanas', descricao: 'Proteja seu aparelho com senhas, biometria e atualizações.' },
    { id: 11, titulo: 'Organização de Arquivos', categoria: 'Produtividade', nivel: 'Básico', duracao: '3 semanas', descricao: 'Mantenha documentos e fotos em ordem com boas práticas.' },
    { id: 12, titulo: 'Introdução à Saúde Digital', categoria: 'Bem-estar', nivel: 'Básico', duracao: '3 semanas', descricao: 'Aprenda a usar informações médicas e agendamentos online.' },
    { id: 13, titulo: 'Acesso a Serviços Públicos', categoria: 'Cidadania', nivel: 'Básico', duracao: '4 semanas', descricao: 'Descubra como acessar documentos e serviços digitais do governo.' },
    { id: 14, titulo: 'Uso de Videoconferência', categoria: 'Comunicação', nivel: 'Básico', duracao: '3 semanas', descricao: 'Participe de reuniões online com mais confiança e clareza.' },
    { id: 15, titulo: 'Como Ler Conteúdo Online', categoria: 'Leitura', nivel: 'Básico', duracao: '3 semanas', descricao: 'Desenvolva hábitos de leitura e interpretação de textos digitais.' },
    { id: 16, titulo: 'Educação Financeira Digital', categoria: 'Financeiro', nivel: 'Intermediário', duracao: '5 semanas', descricao: 'Aprenda a controlar despesas, contas e compras digitais.' },
    { id: 17, titulo: 'Introdução à IA para Iniciantes', categoria: 'Tecnologia', nivel: 'Básico', duracao: '4 semanas', descricao: 'Conheça ferramentas de inteligência artificial de forma simples.' },
    { id: 18, titulo: 'Uso de Assistentes Virtuais', categoria: 'Tecnologia', nivel: 'Básico', duracao: '3 semanas', descricao: 'Descubra como pedir ajuda a assistentes por voz e texto.' },
    { id: 19, titulo: 'Planejamento de Estudos Online', categoria: 'Aprendizado', nivel: 'Básico', duracao: '4 semanas', descricao: 'Organize sua rotina de estudos com recursos digitais.' },
    { id: 20, titulo: 'Primeiros Passos com Tablets', categoria: 'Dispositivos', nivel: 'Iniciante', duracao: '4 semanas', descricao: 'Aprenda a usar tablets e aplicativos de forma intuitiva.' },
]

export function Cursos() {
  const [parametros, setParametros] = useSearchParams()
  const continuar = parametros.get('continuar')

  const [inicial] = useState(() => lerProgresso())
  const [selecionado, setSelecionado] = useState<Curso | null>(() => {
    const id = Number(continuar)
    const item = continuar && Number.isInteger(id) ? CURSOS.find((c) => c.id === id) : undefined
    return item ? comPerguntas(item) : null
  })
  const [aba, setAba] = useState<'conteudo' | 'atividades'>('conteudo')
  const [concluidas, setConcluidas] = useState<Record<number, number>>(inicial.aulasConcluidas)
  const [respostas, setRespostas] = useState<Record<string, number>>(inicial.respostas)
  const [atividadesConcluidas, setAtividadesConcluidas] = useState<Record<string, boolean>>(inicial.atividadesConcluidas)
  const [aviso, setAviso] = useState('')

  // Evita reabrir o curso automaticamente em visitas posteriores.
  useEffect(() => {
    if (continuar !== null) setParametros({}, { replace: true })
  }, [continuar, setParametros])

  useEffect(() => {
    if (!selecionado) return
    const aoTeclar = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelecionado(null) }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [selecionado])

  const progresso = useMemo(() => {
    if (!selecionado) return 0
    return Math.round(((concluidas[selecionado.id] || 0) / selecionado.aulas.length) * 100)
  }, [concluidas, selecionado])

  const salvar = (atualizacao: Parameters<typeof atualizarProgresso>[0], mensagem: string) => {
    try { atualizarProgresso(atualizacao) } catch { setAviso(mensagem) }
  }

  const abrirCurso = (item: Curso) => {
    setSelecionado(comPerguntas(item))
    setAba('conteudo')
    salvar((anterior) => ({ ...anterior, ultimoCursoId: item.id }), 'Não foi possível registrar o curso atual.')
  }

  const concluirProximaAula = () => {
    if (!selecionado) return
    const id = selecionado.id
    const total = selecionado.aulas.length
    if ((concluidas[id] ?? 0) >= total) return
    setConcluidas((estado) => ({ ...estado, [id]: Math.min(total, (estado[id] ?? 0) + 1) }))
    salvar((anterior) => ({
      ...anterior,
      ultimoCursoId: id,
      aulasConcluidas: { ...anterior.aulasConcluidas, [id]: Math.min(total, (anterior.aulasConcluidas[id] ?? 0) + 1) },
    }), 'Não foi possível salvar o progresso.')
  }

  const marcarAtividade = (id: number, index: number) => {
    const chave = `${id}-${index}`
    setAtividadesConcluidas((estado) => ({ ...estado, [chave]: !estado[chave] }))
    salvar((anterior) => ({
      ...anterior,
      ultimoCursoId: id,
      atividadesConcluidas: { ...anterior.atividadesConcluidas, [chave]: !anterior.atividadesConcluidas[chave] },
    }), 'Não foi possível salvar a atividade.')
  }

  const responder = (id: number, index: number, opcao: number) => {
    const chave = `${id}-${index}`
    setRespostas((estado) => ({ ...estado, [chave]: opcao }))
    salvar((anterior) => ({ ...anterior, ultimoCursoId: id, respostas: { ...anterior.respostas, [chave]: opcao } }), 'Não foi possível salvar a resposta.')
  }

  const urlVideo = selecionado ? `https://www.youtube.com/results?search_query=${encodeURIComponent(selecionado.videoBusca)}` : '#'
  const IconeSelecionado = selecionado ? ICONES[selecionado.categoria] ?? MdSchool : MdSchool

  const acertos = selecionado
    ? Object.entries(respostas).filter(([chave, valor]) => chave.startsWith(`${selecionado.id}-`) && valor === selecionado.perguntas?.[Number(chave.split('-')[1])]?.correta).length
    : 0

  return (
    <div className={estilos.container}>
      <section className={estilos.hero}>
        <p className={estilos.rotulo}>APRENDIZADO DIGIWAY</p>
        <h2 className={estilos.titulo}>Aprenda fazendo</h2>
        <p className={estilos.subtitulo}>Conteúdo prático, atividades e indicações de vídeos para transformar cada curso em uma experiência de aprendizagem.</p>
      </section>

      <section className={estilos.grade}>
        {CURSOS.map((item) => {
          const feito = concluidas[item.id] || 0
          const percentual = Math.round((feito / item.aulas.length) * 100)
          const Icone = ICONES[item.categoria] ?? MdSchool
          return (
            <button key={item.id} type="button" className={estilos.card} onClick={() => abrirCurso(item)} aria-label={`Abrir curso ${item.titulo}`} title="Abre aulas, atividades, perguntas e vídeos do curso">
              <span className={estilos.icone}><Icone size={27} /></span>
              <span className={estilos.cardTexto}>
                <span className={estilos.tags}><span className={estilos.categoria}>{item.categoria}</span><span className={estilos.nivel}>{item.nivel}</span></span>
                <span className={estilos.cardTitulo} style={{ display: 'block' }}>{item.titulo}</span>
                <span className={estilos.cardDescricao} style={{ display: 'block' }}>{item.descricao}</span>
                <span className={estilos.progressoLinha} style={{ display: 'block' }}><span className={estilos.progressoFill} style={{ display: 'block', width: `${percentual}%` }} /></span>
                <span className={estilos.rodape}>
                  <MdPlayLesson size={14} aria-hidden="true" /><span>{feito}/{item.aulas.length} aulas</span>
                  <MdSchedule size={14} aria-hidden="true" /><span>{item.duracao}</span>
                </span>
              </span>
              <MdChevronRight className={estilos.seta} size={26} aria-hidden="true" />
            </button>
          )
        })}
      </section>

      {selecionado && (
        <div className={estilos.fundo} onClick={() => setSelecionado(null)}>
          <div className={estilos.modal} role="dialog" aria-modal="true" aria-labelledby="curso-titulo" onClick={(e) => e.stopPropagation()}>
            <div className={estilos.modalTopo}>
              <div className={estilos.modalIcone}><IconeSelecionado size={32} /></div>
              <button type="button" className={estilos.fechar} onClick={() => setSelecionado(null)} aria-label="Fechar curso" autoFocus><MdClose size={24} /></button>
            </div>
            <p className={estilos.modalCategoria}>{selecionado.categoria} · {selecionado.nivel}</p>
            <h2 id="curso-titulo" className={estilos.modalTitulo}>{selecionado.titulo}</h2>
            <p className={estilos.modalTexto}>{selecionado.objetivo}</p>

            <div className={estilos.progressoBox}>
              <div className={estilos.progressoInfo}><span>Seu progresso</span><span>{progresso}%</span></div>
              <div className={estilos.progressoLinhaGrande} role="progressbar" aria-valuenow={progresso} aria-valuemin={0} aria-valuemax={100}>
                <div className={estilos.progressoFill} style={{ width: `${progresso}%`, height: '100%' }} />
              </div>
            </div>

            <div className={estilos.abas} role="tablist">
              <button type="button" role="tab" aria-selected={aba === 'conteudo'} className={`${estilos.aba} ${aba === 'conteudo' ? estilos.abaAtiva : ''}`} onClick={() => setAba('conteudo')}>Aulas</button>
              <button type="button" role="tab" aria-selected={aba === 'atividades'} className={`${estilos.aba} ${aba === 'atividades' ? estilos.abaAtiva : ''}`} onClick={() => setAba('atividades')}>Atividades</button>
            </div>

            {aba === 'conteudo' && (
              <div>
                {selecionado.aulas.map((aula, index) => {
                  const concluida = index < (concluidas[selecionado.id] || 0)
                  return (
                    <div key={aula.titulo} className={estilos.aulaCard}>
                      <div className={`${estilos.numeroAula} ${concluida ? estilos.numeroAulaConcluida : ''}`}>{concluida ? '✓' : index + 1}</div>
                      <div className={estilos.aulaTexto}><span className={estilos.aulaTitulo}>{aula.titulo}</span><span className={estilos.aulaConteudo}>{aula.conteudo}</span></div>
                    </div>
                  )
                })}
                <button type="button" className={estilos.botaoPrincipal} onClick={concluirProximaAula} disabled={progresso === 100}>
                  <MdCheckCircleOutline size={21} aria-hidden="true" />
                  {progresso === 100 ? 'Curso concluído' : 'Marcar próxima aula como concluída'}
                </button>
              </div>
            )}

            {aba === 'atividades' && (
              <>
                <div>
                  {selecionado.atividades.map((atividade, index) => {
                    const feita = Boolean(atividadesConcluidas[`${selecionado.id}-${index}`])
                    return (
                      <button key={atividade.titulo} type="button" role="checkbox" aria-checked={feita} className={`${estilos.atividadeCard} ${feita ? estilos.atividadeConcluida : ''}`} onClick={() => marcarAtividade(selecionado.id, index)}>
                        <span className={estilos.atividadeIcon}>{feita ? <MdCheck size={22} /> : <MdAssignment size={22} />}</span>
                        <span className={estilos.aulaTexto}>
                          <span className={estilos.aulaTitulo}>{index + 1}. {atividade.titulo}</span>
                          <span className={estilos.aulaConteudo}>{atividade.instrucao}</span>
                          <span className={estilos.marcarAtividade}>{feita ? 'Atividade concluída' : 'Clique para marcar como concluída'}</span>
                        </span>
                      </button>
                    )
                  })}
                  <p className={estilos.dica}>Dica: faça as atividades fora do site e use o espaço para praticar. O objetivo é transformar o conteúdo em uma habilidade real.</p>
                </div>

                <div className={estilos.quizBox}>
                  <div className={estilos.quizCabecalho}>
                    <MdQuiz size={24} aria-hidden="true" />
                    <div>
                      <span className={estilos.quizTitulo}>Teste seus conhecimentos</span>
                      <span className={estilos.quizSubtitulo}>Responda e confira a explicação de cada questão. {acertos}/{selecionado.perguntas?.length ?? 0} corretas.</span>
                    </div>
                  </div>
                  {(selecionado.perguntas ?? []).map((q, qIndex) => {
                    const chave = `${selecionado.id}-${qIndex}`
                    const resposta = respostas[chave]
                    const respondeu = typeof resposta === 'number'
                    return (
                      <div key={chave} className={estilos.questao} role="radiogroup" aria-label={`Questão ${qIndex + 1}`}>
                        <p className={estilos.questaoNumero}>QUESTÃO {qIndex + 1}</p>
                        <p className={estilos.questaoTexto}>{q.pergunta}</p>
                        {q.opcoes.map((opcao, opcaoIndex) => {
                          const marcada = resposta === opcaoIndex
                          const correta = respondeu && q.correta === opcaoIndex
                          const errada = respondeu && marcada && !correta
                          return (
                            <button key={opcao} type="button" role="radio" aria-checked={marcada} className={`${estilos.opcaoQuiz} ${marcada ? estilos.opcaoSelecionada : ''} ${correta ? estilos.opcaoCorreta : ''} ${errada ? estilos.opcaoErrada : ''}`} onClick={() => responder(selecionado.id, qIndex, opcaoIndex)}>
                              <span className={`${estilos.radio} ${marcada ? estilos.radioSelecionado : ''}`}>{marcada && <span className={estilos.radioPonto} />}</span>
                              <span className={estilos.opcaoTexto}>{opcao}</span>
                            </button>
                          )
                        })}
                        {respondeu && (
                          <div className={`${estilos.feedback} ${resposta === q.correta ? estilos.feedbackCerto : estilos.feedbackErro}`} role="status">
                            {resposta === q.correta ? <MdCheckCircle size={20} /> : <MdInfo size={20} />}
                            <div><span className={estilos.feedbackTitulo}>{resposta === q.correta ? 'Resposta correta!' : 'Quase lá!'}</span><span className={estilos.feedbackTexto}>{q.explicacao}</span></div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </>
            )}

            <a className={estilos.videoBotao} href={urlVideo} target="_blank" rel="noopener noreferrer" aria-label={`Abrir vídeos recomendados para ${selecionado.titulo}`}>
              <MdPlayCircleFilled size={24} aria-hidden="true" />
              <span style={{ flex: 1 }}><span className={estilos.videoTitulo}>Vídeos recomendados</span><span className={estilos.videoTexto}>Abrir no YouTube uma seleção de vídeos sobre este tema</span></span>
              <MdOpenInNew size={19} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <ModalMensagem exibir={aviso !== ''} titulo="Aviso" texto={aviso} ocultar={() => setAviso('')} />
    </div>
  )
}
