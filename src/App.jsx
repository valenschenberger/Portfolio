import { useEffect, useRef, useState } from 'react';
import Orb from './components/Orb.jsx';

const skills = [
  {
    title: 'Arquitectura & Análisis',
    tags: ['POO', 'Diseño UML', 'APIs REST', 'RPA', 'Simulación (Octave / Vensim / Simio)'],
  },
  {
    title: 'Desarrollo & Datos',
    tags: ['C#', '.NET', 'Angular', 'Next.js', 'SQL Server', 'Pascal', 'Smalltalk'],
  },
  {
    title: 'Infraestructura & IA',
    tags: ['Fundamentos IA y LLMs', 'Claude', 'Ollama (LLMs)', 'Antigravity', 'Vercel', 'Supabase', 'EmailJS', 'Resend'],
  },
  {
    title: 'Herramientas',
    tags: ['Git', 'VS Code', 'Visual Studio', 'Postman', 'DBeaver', 'SSMS', 'Arduino IDE', 'ESP32'],
  },
];

const projects = [
  {
    id: 'wayfinder',
    title: 'WayFinder (App Integradora)',
    description:
      'Aplicación integradora de gestión turística desarrollada en equipo con arquitectura modular y foco en escalabilidad.',
    technologies: ['C#', '.NET', 'Angular', 'SQL Server'],
    link: 'https://github.com/Equipo-de-desarrollo-LSD/App',
  },
  {
    id: 'catastro',
    title: 'Sistema de Gestión Catastral',
    description:
      'Sistema de gestión catastral en Pascal. Incluye ABMC de contribuyentes y terrenos, cálculo automático de avalúos, estadísticas detalladas y reportes ordenados mediante árboles binarios y archivos.',
    technologies: ['Pascal', 'Árboles Binarios', 'Archivos'],
    link: 'https://github.com/valenschenberger/Proyecto-Catastro',
  },
  {
    id: 'bilingue-interprete',
    title: 'Bilingue-Interprete',
    description:
      'Intérprete robusto desarrollado en Pascal para un lenguaje de dominio específico (DSL) especializado en cálculo matricial avanzado y operaciones aritméticas de precisión.',
    technologies: ['Pascal', 'DSL', 'Cálculo Matricial'],
    link: 'https://github.com/valenschenberger/Bilingue-Interprete',
  },
  {
    id: 'proyectos-octave',
    title: 'Proyectos Octave',
    description:
      'Modelos de simulación en Octave usando métodos numéricos (FEM y Diferencias Finitas) para propagación de señales y redes neuronales.',
    technologies: ['Octave', 'MATLAB', 'FEM', 'Redes Neuronales'],
    link: 'https://github.com/valenschenberger/Proyectos-Octave',
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [menuLight, setMenuLight] = useState(false);
  const menuRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const [activeSkill, setActiveSkill] = useState(0);
  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    const updateScrollState = () => {
      const skillsEl = skillsRef.current;
      if (skillsEl) {
        const { top } = skillsEl.getBoundingClientRect();
        setShowLogo(top <= window.innerHeight * 0.35);
      }

      const projectsEl = projectsRef.current;
      if (projectsEl) {
        const { top } = projectsEl.getBoundingClientRect();
        setMenuLight(top <= 48);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handlePrevProject = () => {
    setActiveProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNextProject = () => {
    setActiveProject((prev) => (prev + 1) % projects.length);
  };

  const getCardPosition = (index) => {
    const total = projects.length;
    const offset = (index - activeProject + total) % total;
    if (offset === 0) return 'active';
    if (offset === 1) return 'next';
    if (offset === total - 1) return 'prev';
    return 'back';
  };
  return (
    <>
      <a
        href="#hero"
        id="floating-logo"
        className={`floating-logo${showLogo ? ' floating-logo--visible' : ''}`}
        aria-label="Volver al inicio"
        aria-hidden={!showLogo}
        tabIndex={showLogo ? 0 : -1}
        onClick={(event) => {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        VSZ
      </a>

      <header className="menu-shell" ref={menuRef}>
        <button
          type="button"
          className={`menu-toggle${menuOpen ? ' menu-toggle--open' : ''}${menuLight ? ' is-light' : ''}`}
          id="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
        >
          <svg
            className="menu-toggle__icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line className="menu-toggle__line menu-toggle__line--h" x1="5" y1="12" x2="19" y2="12" />
            <line className="menu-toggle__line menu-toggle__line--v" x1="12" y1="5" x2="12" y2="19" />
          </svg>
        </button>

        <nav
          id="site-menu"
          className={`menu-dropdown${menuOpen ? ' menu-dropdown--open' : ''}`}
          aria-label="Navegación principal"
          aria-hidden={!menuOpen}
        >
          <a
            href="#habilidades"
            id="nav-habilidades"
            className="menu-dropdown__link"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            Habilidades
          </a>
          <a
            href="#proyectos"
            id="nav-proyectos"
            className="menu-dropdown__link"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            Proyectos
          </a>
          <a
            href="#contacto"
            id="nav-contacto"
            className="menu-dropdown__link"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            Contacto
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="hero" style={{ position: 'relative' }}>
          <div style={{ width: '100%', height: '100%', position: 'absolute', inset: 0, zIndex: 0 }}>
            <Orb
              colors={["#ef4444", "#f97316", "#ef4444"]}
              hoverIntensity={1}
              trail={1}
              rotateOnHover
              followCursor
              clickPulse
              backgroundColor="#ffffff"
            />
          </div>
          <div
            className="hero__content"
            style={{ position: 'relative', zIndex: 10, pointerEvents: 'none' }}
          >
            <h1 className="hero__title">Valentina Schenberger Zanetta</h1>
            <div className="hero__description">
              <p>Estudiante de Ingeniería en Sistemas de Información.</p>
              <p>Diseño y desarrollo soluciones de software, abarcando el ciclo completo</p>
              <p>-relevamiento de requerimientos, el modelado de datos e implementación técnica-</p>
              <p>Combino visión funcional, desarrollo práctico e inglés avanzado para transformar necesidades reales en productos concretos.</p>
            </div>
          </div>
        </section>

        <section className="skills" id="habilidades" ref={skillsRef}>
          <h2 className="section-title">Competencias y Habilidades</h2>
          <div className="profile" id="perfil">
            <span className="profile__label">Perfil & Educación</span>
            <p className="profile__text">
              Ing. en Sistemas (UTN FRCU) <span className="profile__dot">·</span> Inglés Avanzado (B2)
            </p>
          </div>
          <div className="skills-accordion" role="region" aria-label="Categorías de competencias y habilidades">
            {skills.map((s, i) => {
              const isActive = i === activeSkill;
              return (
                <article
                  key={s.title}
                  id={`skill-card-${i + 1}`}
                  className={`skill-panel skill-panel--${i + 1}${isActive ? ' skill-panel--active' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  onClick={() => setActiveSkill(i)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setActiveSkill(i);
                    }
                  }}
                >
                  <div className="skill-panel__header">
                    <h3 className="skill-panel__title">{s.title}</h3>
                  </div>

                  <div className="skill-panel__content" aria-hidden={!isActive}>
                    <div className="skill-panel__content-inner">
                      <ul className="skill-panel__tags">
                        {s.tags.map((t) => (
                          <li className="skill-panel__tag" key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="projects" id="proyectos" ref={projectsRef}>
          <div className="projects__inner">
            <h2 className="section-title section-title--light">Proyectos</h2>
            <div className="carousel" role="region" aria-label="Carrusel de proyectos">
              <button
                type="button"
                className="carousel__btn carousel__btn--prev"
                id="carousel-prev"
                onClick={handlePrevProject}
                aria-label="Proyecto anterior"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <div className="carousel__stage">
                {projects.map((project, index) => {
                  const position = getCardPosition(index);
                  const isActive = position === 'active';
                  return (
                    <article
                      className={`artifact artifact--${position}`}
                      id={`proyecto-${project.id}`}
                      key={project.id}
                      onClick={() => {
                        if (!isActive) setActiveProject(index);
                      }}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      <div className="artifact__preview" />
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <ul className="artifact__tags">
                        {project.technologies.map((tech) => (
                          <li className="artifact__tag" key={tech}>{tech}</li>
                        ))}
                      </ul>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="artifact__link"
                        id={`link-proyecto-${project.id}`}
                        tabIndex={isActive ? 0 : -1}
                      >
                        Ver en GitHub →
                      </a>
                    </article>
                  );
                })}
              </div>

              <button
                type="button"
                className="carousel__btn carousel__btn--next"
                id="carousel-next"
                onClick={handleNextProject}
                aria-label="Proyecto siguiente"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <div className="carousel__dots" role="tablist" aria-label="Seleccionar proyecto">
                {projects.map((project, index) => (
                  <button
                    type="button"
                    key={project.id}
                    role="tab"
                    aria-selected={index === activeProject}
                    aria-label={`Ver ${project.title}`}
                    className={`carousel__dot${index === activeProject ? ' carousel__dot--active' : ''}`}
                    onClick={() => setActiveProject(index)}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="contact" id="contacto">
            <h2 className="section-title section-title--light">Contacto</h2>
            <p>
              <a href="mailto:valenschenberger@gmail.com">valenschenberger@gmail.com</a>
              {' · '}
              <a
                href="https://www.linkedin.com/in/valentinaschenberger2004"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              {' · '}
              <a
                href="https://github.com/valenschenberger"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
