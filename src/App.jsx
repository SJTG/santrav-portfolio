import { projects, toolGroups, EMAIL, LINKEDIN, GITHUB } from './data';
import { GithubContributions } from './components/GithubContributions';

function App() {
  return (
    <>
      <header className="site-header">
        <a href="#" className="site-name">Santino Travasso</a>
        <nav>
          <a href="#proyectos">Proyectos</a>
          <a href="#herramientas">Herramientas</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>
        <section className="intro">
          <img
            src={`${import.meta.env.BASE_URL}profile.png`}
            alt="Foto de Santino"
            className="portrait"
          />
          <div>
            <h1>Santino Joaquin Travasso Garnier</h1>
            <p>
              Estudio la Licenciatura en Gestión de Tecnologías de la Información en Buenos Aires
              y programo. Hago aplicaciones web y móviles, y en mis ratos libres juegos en Godot
              y modelos en Blender.
            </p>
            <p>
              Me interesa la parte en la que la gestión y el código se cruzan: entender qué
              necesita alguien y armar algo que lo resuelva sin vueltas.
            </p>
          </div>
        </section>

        <section id="proyectos">
          <h2>Proyectos</h2>
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.name} className="project">
                <img src={p.image} alt={`Captura de ${p.name}`} loading="lazy" />
                <div>
                  <h3>
                    {p.name}
                    {p.status && <span className="status">{p.status}</span>}
                  </h3>
                  <p>{p.description}</p>
                  {p.pending && <p className="muted">{p.pending}</p>}
                  <p className="meta">
                    {p.stack.join(' · ')}
                    {' — '}
                    {p.github ? (
                      <a href={p.github} target="_blank" rel="noreferrer">código</a>
                    ) : (
                      <span>repositorio privado</span>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <GithubContributions />

        <section id="herramientas">
          <h2>Herramientas</h2>
          <dl className="tools">
            {toolGroups.map((g) => (
              <div key={g.label} className="tool-row">
                <dt>{g.label}</dt>
                <dd>
                  {g.tools.map((t) => (
                    <span key={t.name} className="tool">
                      <img src={t.image} alt="" loading="lazy" />
                      {t.name}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contacto">
          <h2>Contacto</h2>
          <p>
            Escribime a <a href={`mailto:${EMAIL}`}>{EMAIL}</a> o por{' '}
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <span>Buenos Aires, Argentina</span>
        <span>
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          {' · '}
          <a href="https://github.com/SJTG/santrav-portfolio" target="_blank" rel="noreferrer">
            código de este sitio
          </a>
        </span>
      </footer>
    </>
  );
}

export default App;
