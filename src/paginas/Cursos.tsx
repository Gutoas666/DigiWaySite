import { useState } from 'react'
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
]

export function Cursos() {
    const [cursoSelecionado, setCursoSelecionado] = useState<Curso | null>(cursos[0])

    return (
        <div className={estilos.container}>
            <section className={estilos.hero}>
                <div className={estilos.textoHero}>
                    <p className={estilos.rotulo}>Catálogo de cursos</p>
                    <h1>Escolha um caminho de aprendizado</h1>
                    <p className={estilos.subtitulo}>
                        O DigiWay reúne 20 opções de cursos pensadas para facilitar o acesso à tecnologia.
                        Cada opção estará conectada a uma API para atribuição da função correspondente ao perfil do usuário.
                    </p>
                </div>

                <div className={estilos.resumoSelecionado}>
                    <h2>{cursoSelecionado?.titulo ?? 'Selecione um curso'}</h2>
                    <p>
                        {cursoSelecionado?.descricao ?? 'Escolha uma opção para ver os detalhes e a proposta do curso.'}
                    </p>
                    <span>Integração futura com API</span>
                </div>
            </section>

            <section className={estilos.grade}>
                {cursos.map((curso) => (
                    <button
                        key={curso.id}
                        type="button"
                        className={`${estilos.cartao} ${cursoSelecionado?.id === curso.id ? estilos.cartaoSelecionado : ''}`}
                        onClick={() => setCursoSelecionado(curso)}
                    >
                        <div className={estilos.cabecalhoCartao}>
                            <span className={estilos.categoria}>{curso.categoria}</span>
                            <span className={estilos.nivel}>{curso.nivel}</span>
                        </div>
                        <h3>{curso.titulo}</h3>
                        <p>{curso.descricao}</p>
                        <div className={estilos.rodapeCartao}>
                            <span>{curso.duracao}</span>
                            <span className={estilos.apiTexto}>API para atribuição da função</span>
                        </div>
                    </button>
                ))}
            </section>
        </div>
    )
}
