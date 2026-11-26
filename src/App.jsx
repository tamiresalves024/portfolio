
import './App.css'

const projetos = [
  {
    numero: '01',
    nome: 'NEXUS Dashboard',
    categoria: 'Sistema de gestão empresarial',
    descricao:
      'Uma plataforma de gerenciamento empresarial que reúne vendas, produtos, clientes, despesas e relatórios em um único ambiente.',
    tecnologias: ['React', 'JavaScript', 'Supabase', 'CSS'],
    imagem: '/images/nexus-dashboard.png',
    demo: 'https://nexus-dashboard-dun-seven.vercel.app/',
    github: 'https://github.com/tamiresalves024/nexus-dashboard',
  },
]

function App() {
  return (
    <main>
      <nav className="navbar">
        <a href="#" className="logo">tamires<span>.</span></a>

        <div className="nav-links">
          <a href="#sobre">Sobre</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </div>

        <a href="#contato" className="nav-button">
          Vamos conversar <span>↗</span>
        </a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="availability">
            <span className="status-dot"></span>
            Disponível para oportunidades
          </span>

          <p className="intro">OLÁ! EU SOU TAMIRES</p>

          <h1>
            Transformando ideias em
            <span> experiências digitais.</span>
          </h1>

          <p className="hero-description">
            Sou desenvolvedora em formação e gosto de transformar
            desafios em soluções digitais funcionais, intuitivas
            e bem construídas.
          </p>

          <div className="hero-buttons">
            <a href="#projetos" className="primary-button">
              Explorar projetos <span>↗</span>
            </a>

            <a href="#contato" className="secondary-button">
              Vamos conversar
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/tamiresalves024"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/tamires-alves-b1baa4277/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="code-header">
              <span></span>
              <span></span>
              <span></span>
              <small>about-me.js</small>
            </div>

            <div className="code-content">
              <p><span className="code-purple">const</span> tamires = {'{'}</p>
              <p className="indent">area: <span className="code-green">'Development'</span>,</p>
              <p className="indent">focus: <span className="code-green">'Web'</span>,</p>
              <p className="indent">creativity: <span className="code-purple">true</span>,</p>
              <p className="indent">learning: <span className="code-purple">true</span></p>
              <p>{'}'}</p>
              <br />
              <p><span className="code-purple">console</span>.log(<span className="code-green">'Hello, world!'</span>)</p>
            </div>

            <div className="visual-icon">{'</>'}</div>
          </div>

          <div className="floating-tag tag-one">React.js</div>
          <div className="floating-tag tag-two">JavaScript</div>
          <div className="floating-tag tag-three">Supabase</div>
        </div>
      </section>

      <section className="about" id="sobre">
        <div className="section-heading">
          <p className="section-label">UM POUCO SOBRE MIM</p>
          <h2>Tecnologia, criatividade e vontade de construir.</h2>
        </div>

        <div className="about-content">
          <p>
            Minha jornada na tecnologia é movida pela curiosidade,
            pelo aprendizado constante e pela vontade de criar
            soluções que façam sentido na prática.
          </p>

          <p>
            Tenho desenvolvido aplicações web completas, explorando
            tanto a interface que as pessoas utilizam quanto a lógica
            e a estrutura que fazem tudo funcionar.
          </p>
        </div>
      </section>

      <section className="skills" id="habilidades">
        <p className="section-label">FERRAMENTAS DO MEU DIA A DIA</p>
        <h2>Tecnologias e habilidades</h2>

        <div className="skill-list">
          {[
            'HTML',
            'CSS',
            'JavaScript',
            'React',
            'Vite',
            'Supabase',
            'Git',
            'GitHub',
          ].map(skill => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="projects" id="projetos">
        <div className="projects-heading">
          <div>
            <p className="section-label">MEU TRABALHO</p>
            <h2>Projetos selecionados</h2>
          </div>

          <p>
            Alguns projetos que representam meu aprendizado,
            minhas habilidades e minha evolução na tecnologia.
          </p>
        </div>

        <div className="projects-grid">
          {projetos.map(projeto => (
            <article className="project-card" key={projeto.numero}>
              <div className="project-image">
                <img
                  src={projeto.imagem}
                  alt={`Interface do projeto ${projeto.nome}`}
                />
                <span className="project-index">{projeto.numero}</span>
              </div>

              <div className="project-content">
                <span className="project-type">{projeto.categoria}</span>

                <h3>{projeto.nome}</h3>

                <p>{projeto.descricao}</p>

                <div className="project-tags">
                  {projeto.tecnologias.map(tecnologia => (
                    <span key={tecnologia}>{tecnologia}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={projeto.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    Ver projeto ↗
                  </a>

                  <a
                    href={projeto.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    Código no GitHub ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contato">
        <p className="section-label">VAMOS CONVERSAR?</p>
        <h2>Tem uma ideia? Vamos tirar do papel.</h2>

        <p>
          Estou aberta a conhecer novos projetos, trocar ideias
          e construir soluções digitais.
        </p>

       <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=tamires.alves024@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="primary-button"
>
  Entre em contato ↗
</a>
      </section>

      <footer>
        <a href="#" className="logo">tamires<span>.</span></a>
        <p>© 2026 · Desenvolvido com dedicação e código.</p>

        <div className="social-links">
          <a
            href="https://github.com/tamiresalves024"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/tamires-alves-b1baa4277/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </footer>
    </main>
  )
}

export default App
