import type { ComponentType } from 'react'
import {
  MdPublic, MdPersonAddAlt1, MdLockOutline, MdMenuBook, MdPlayCircleOutline, MdTrendingUp, MdPersonOutline,
  MdAccessibilityNew, MdLogout, MdFavoriteBorder, MdSchool, MdVolunteerActivism,
} from 'react-icons/md'
import estilos from './Sobre.module.css'
import logo from '../assets/imagens/image.png'
import fotoGustavo from '../assets/imagens/gustavo.jpg'
import fotoVictor from '../assets/imagens/fumaca.jpg'
import fotoLeonardo from '../assets/imagens/leonardo.jpg'
import fotoLeandro from '../assets/imagens/leandro.jpeg'

type Icone = ComponentType<{ size?: number; 'aria-hidden'?: boolean }>

const EQUIPE = [
  { nome: 'Gustavo T', cargo: 'Desenvolvimento e Documentação', foto: fotoGustavo },
  { nome: 'Victor Felipe', cargo: 'Design e Experiência do Usuário', foto: fotoVictor },
  { nome: 'Leonardo Prates', cargo: 'Back-end e Banco de Dados', foto: fotoLeonardo },
  { nome: 'Leandro Amorim', cargo: 'Pesquisa e Conteúdo', foto: fotoLeandro },
]

const FUNCIONALIDADES: { icone: Icone; titulo: string; descricao: string }[] = [
  { icone: MdPersonAddAlt1, titulo: 'Criação de conta', descricao: 'Cadastro de usuários com e-mail e senha.' },
  { icone: MdLockOutline, titulo: 'Autenticação segura', descricao: 'Login e proteção das páginas privadas.' },
  { icone: MdMenuBook, titulo: 'Cursos educativos', descricao: 'Aulas, atividades e questionários de tecnologia.' },
  { icone: MdPlayCircleOutline, titulo: 'Continue aprendendo', descricao: 'Retome o curso de onde parou, acompanhando seu progresso.' },
  { icone: MdTrendingUp, titulo: 'Acompanhamento de progresso', descricao: 'Visualize aulas concluídas e seu avanço nos estudos.' },
  { icone: MdPersonOutline, titulo: 'Perfil personalizado', descricao: 'Consulte e atualize as informações da sua conta.' },
  { icone: MdAccessibilityNew, titulo: 'Acessibilidade', descricao: 'Interface com linguagem simples e recursos de acessibilidade.' },
  { icone: MdLogout, titulo: 'Encerramento de sessão', descricao: 'Saia da sua conta de maneira segura.' },
]

const VALORES: { icone: Icone; titulo: string; texto: string }[] = [
  { icone: MdFavoriteBorder, titulo: 'Inclusão', texto: 'Aproximar as pessoas da tecnologia, respeitando suas necessidades.' },
  { icone: MdSchool, titulo: 'Educação', texto: 'Transformar informações em conhecimentos práticos.' },
  { icone: MdAccessibilityNew, titulo: 'Acessibilidade', texto: 'Tornar o aprendizado digital mais simples e compreensível.' },
  { icone: MdVolunteerActivism, titulo: 'Autonomia', texto: 'Ajudar cada pessoa a utilizar recursos digitais com confiança.' },
]

export function Sobre() {
  return (
    <div className={estilos.pagina}>
      <section className={estilos.apresentacao}>
        <div className={estilos.logoCaixa}><img className={estilos.logo} src={logo} alt="Logotipo do DigiWay" /></div>
        <p className={estilos.rotulo}>CONHEÇA O DIGIWAY</p>
        <h2 className={estilos.titulo}>Tecnologia que inclui quem ficou para trás</h2>
        <p className={estilos.paragrafo}>O DigiWay nasceu com uma missão simples: tornar o mundo digital mais acessível para todos, independentemente da idade ou do nível de experiência com tecnologia.</p>
      </section>

      <section className={estilos.missao}>
        <MdPublic size={32} aria-hidden="true" />
        <p className={estilos.missaoRotulo}>NOSSA MISSÃO</p>
        <h3 className={estilos.missaoTitulo}>Inclusão digital com linguagem humana</h3>
        <p className={estilos.missaoTexto}>Nosso objetivo é ajudar pessoas com pouca familiaridade com a tecnologia a desenvolver habilidades digitais por meio de aulas, atividades práticas e conteúdos acessíveis.</p>
      </section>

      <section className={estilos.bloco}>
        <p className={estilos.rotulo}>O APLICATIVO</p>
        <h3 className={estilos.secaoTitulo}>O que você encontra no DigiWay</h3>
        <p className={estilos.descricaoSecao}>Conheça as principais funcionalidades desenvolvidas para facilitar seu aprendizado.</p>
        <div className={estilos.lista}>
          {FUNCIONALIDADES.map(({ icone: Icone, titulo, descricao }) => (
            <div key={titulo} className={estilos.item}>
              <div className={estilos.itemIcone}><Icone size={23} aria-hidden /></div>
              <div><span className={estilos.itemTitulo}>{titulo}</span><span className={estilos.itemDescricao}>{descricao}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className={estilos.bloco}>
        <p className={estilos.rotulo}>NOSSOS VALORES</p>
        <h3 className={estilos.secaoTitulo}>O que nos motiva</h3>
        <div className={estilos.lista}>
          {VALORES.map(({ icone: Icone, titulo, texto }) => (
            <div key={titulo} className={`${estilos.item} ${estilos.valor}`}>
              <div className={estilos.itemIcone}><Icone size={23} aria-hidden /></div>
              <div><span className={estilos.itemTitulo}>{titulo}</span><span className={estilos.itemDescricao}>{texto}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className={estilos.bloco}>
        <p className={estilos.rotulo}>A EQUIPE</p>
        <h3 className={estilos.secaoTitulo}>Quem está por trás do DigiWay</h3>
        <p className={estilos.descricaoSecao}>O projeto é desenvolvido por quatro estudantes do curso técnico em Desenvolvimento de Sistemas da Etec de Hortolândia.</p>
        <div className={estilos.lista}>
          {EQUIPE.map((membro) => (
            <div key={membro.nome} className={estilos.membro}>
              <img className={estilos.foto} src={membro.foto} alt={`Foto de ${membro.nome}`} />
              <div><span className={estilos.nome}>{membro.nome}</span><span className={estilos.cargo}>{membro.cargo}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className={estilos.rodape}>
        <MdSchool size={30} aria-hidden="true" />
        <p className={estilos.rodapeTitulo}>DigiWay</p>
        <p className={estilos.rodapeTexto}>Trabalho de Conclusão de Curso</p>
        <p className={estilos.rodapeTexto}>Etec de Hortolândia</p>
        <p className={estilos.rodapeTexto}>Desenvolvimento de Sistemas · 3DSB</p>
      </section>
    </div>
  )
}
