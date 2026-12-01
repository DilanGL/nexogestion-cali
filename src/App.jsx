
import { useState } from 'react'
import './App.css'

const services = [
  {
    number: '01',
    icon: '▦',
    title: 'Gestión de inventarios',
    description:
      'Controla existencias, movimientos y productos desde un solo lugar. Mantén organizada la información de tu negocio.',
    tags: ['Control de stock', 'Movimientos', 'Alertas'],
  },
  {
    number: '02',
    icon: '↗',
    title: 'Ventas y operaciones',
    description:
      'Digitaliza el registro de ventas y organiza tus operaciones para tener una visión más clara de tu negocio.',
    tags: ['Registro de ventas', 'Seguimiento', 'Reportes'],
  },
  {
    number: '03',
    icon: '◎',
    title: 'Gestión de clientes',
    description:
      'Centraliza la información de tus clientes, conserva su historial y fortalece las relaciones comerciales.',
    tags: ['Base de clientes', 'Historial', 'CRM'],
  },
  {
    number: '04',
    icon: '▤',
    title: 'Informes administrativos',
    description:
      'Convierte los datos de tu empresa en información organizada que facilite el análisis y la toma de decisiones.',
    tags: ['Indicadores', 'Estadísticas', 'Informes'],
  },
  {
    number: '05',
    icon: '⌘',
    title: 'Automatización e integración',
    description:
      'Conecta herramientas y automatiza tareas repetitivas para simplificar los procesos de trabajo.',
    tags: ['Integraciones', 'Automatización', 'Flujos'],
  },
  {
    number: '06',
    icon: '⚙',
    title: 'Desarrollo y soporte',
    description:
      'Diseñamos soluciones desde cero y te acompañamos durante su implementación, mantenimiento y evolución.',
    tags: ['Software a medida', 'Implementación', 'Soporte'],
  },
]

const steps = [
  {
    number: '01',
    title: 'Conocemos tu negocio',
    description:
      'Escuchamos tus necesidades, analizamos tus procesos e identificamos oportunidades de mejora.',
  },
  {
    number: '02',
    title: 'Diseñamos la solución',
    description:
      'Definimos las funcionalidades, el alcance y una propuesta adaptada a tus objetivos.',
  },
  {
    number: '03',
    title: 'Desarrollamos',
    description:
      'Construimos el software, realizamos pruebas y ajustamos los detalles necesarios.',
  },
  {
    number: '04',
    title: 'Implementamos y acompañamos',
    description:
      'Ponemos la solución en funcionamiento y ofrecemos capacitación y soporte acordado.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <header className="header">
        <div className="container nav-container">
          <a href="#inicio" className="brand" onClick={closeMenu}>
            <img
              src="/logo-nexogestion.webp"
              alt="Logo de NexoGestión Cali"
              className="brand-logo"
            />
            <span className="brand-name">
              NexoGestión<span> Cali</span>
            </span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
            <a href="#inicio" onClick={closeMenu}>Inicio</a>
            <a href="#servicios" onClick={closeMenu}>Servicios</a>
            <a href="#nosotros" onClick={closeMenu}>Nosotros</a>
            <a href="#proceso" onClick={closeMenu}>Cómo trabajamos</a>
            <a href="#contacto" className="nav-cta" onClick={closeMenu}>
              Hablemos <span>↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-glow"></div>
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="status-dot"></span>
                TECNOLOGÍA PARA EL CRECIMIENTO EMPRESARIAL
              </div>

              <h1>
                Tu negocio tiene
                <br />
                su propio camino.
                <br />
                <span>Tu software también.</span>
              </h1>

              <p className="hero-description">
                Creamos soluciones tecnológicas a la medida de tu empresa.
                Digitaliza tus procesos, organiza tu información y lleva
                tu negocio al siguiente nivel.
              </p>

              <div className="hero-actions">
                <a href="#contacto" className="button button-primary">
                  Cuéntanos tu proyecto <span>↗</span>
                </a>
                <a href="#servicios" className="button button-secondary">
                  Explorar servicios <span>↓</span>
                </a>
              </div>

              <div className="hero-note">
                <span className="note-line"></span>
                SOLUCIONES PERSONALIZADAS · SANTIAGO DE CALI
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-orbit orbit-one"></div>
              <div className="visual-orbit orbit-two"></div>

              <div className="dashboard">
                <div className="dashboard-top">
                  <div className="dashboard-brand">
                    <span className="mini-symbol">N</span>
                    <span>Panel empresarial</span>
                  </div>
                  <span className="dashboard-indicator">● Sistema de ejemplo</span>
                </div>

                <div className="dashboard-welcome">
                  <span>VISTA GENERAL</span>
                  <h3>Todo en un mismo lugar.</h3>
                  <p>Una visión organizada de tus operaciones.</p>
                </div>

                <div className="dashboard-stats">
                  <div className="stat-card">
                    <span>Inventario</span>
                    <strong>Control</strong>
                    <small>Existencias organizadas</small>
                    <div className="stat-graphic bars">
                      <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
                    </div>
                  </div>
                  <div className="stat-card">
                    <span>Operaciones</span>
                    <strong>Gestión</strong>
                    <small>Procesos centralizados</small>
                    <div className="stat-graphic line-graphic">
                      <svg viewBox="0 0 180 48" preserveAspectRatio="none">
                        <path d="M0 38 L25 30 L48 34 L72 13 L98 24 L120 10 L145 19 L180 3" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="dashboard-bottom">
                  <div>
                    <span className="bottom-icon">✓</span>
                    <span>Información centralizada</span>
                  </div>
                  <span className="bottom-label">EJEMPLO ILUSTRATIVO</span>
                </div>
              </div>

              <div className="floating-card floating-top">
                <span className="floating-icon">⌘</span>
                <div>
                  <strong>A tu medida</strong>
                  <small>Diseñado para tu negocio</small>
                </div>
              </div>

              <div className="floating-card floating-bottom">
                <span className="floating-icon">↗</span>
                <div>
                  <strong>Más organización</strong>
                  <small>Mejores procesos</small>
                </div>
              </div>
            </div>
          </div>

          <div className="container hero-footer">
            <span>01 — SOFTWARE PERSONALIZADO</span>
            <span>02 — GESTIÓN EMPRESARIAL</span>
            <span>03 — TRANSFORMACIÓN DIGITAL</span>
          </div>
        </section>

        <section className="intro-section" id="nosotros">
          <div className="container intro-grid">
            <div className="section-label">
              <span>01 / NUESTRA PROPUESTA</span>
              <span className="label-line"></span>
            </div>

            <div className="intro-content">
              <h2>
                La tecnología debe
                <br />
                adaptarse a tu negocio,
                <br />
                <span>no al contrario.</span>
              </h2>
              <div className="intro-description">
                <p>
                  Cada empresa tiene procesos, objetivos y necesidades
                  diferentes. Por eso creemos que las herramientas
                  tecnológicas deben responder a su realidad.
                </p>
                <p>
                  En NexoGestión desarrollamos software empresarial bajo
                  demanda, pensado para ayudarte a trabajar de manera
                  más organizada y eficiente.
                </p>
                <a href="#contacto" className="text-link">
                  Hablemos de lo que necesitas <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section" id="servicios">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-kicker">02 / QUÉ HACEMOS</span>
                <h2>Soluciones para<br /><span>cada necesidad.</span></h2>
              </div>
              <p>
                Desarrollamos herramientas digitales que responden a los
                desafíos administrativos y operativos de tu empresa.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-top">
                    <span className="service-number">{service.number}</span>
                    <span className="service-icon">{service.icon}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a href="#contacto" className="service-link" aria-label={`Consultar por ${service.title}`}>
                    ↗
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="value-section">
          <div className="container value-grid">
            <div className="value-copy">
              <span className="section-kicker">03 / POR QUÉ NEXOGESTIÓN</span>
              <h2>
                No se trata de
                <br />
                tener más software.
                <br />
                <span>Se trata de tener</span>
                <br />
                el software correcto.
              </h2>
              <p>
                Nuestra propuesta parte de entender cómo funciona tu empresa
                para desarrollar una herramienta que tenga sentido para tus
                procesos y tus objetivos.
              </p>
              <a href="#contacto" className="button button-primary">
                Conversemos <span>↗</span>
              </a>
            </div>

            <div className="value-list">
              <div className="value-item">
                <span>01</span>
                <div>
                  <h3>Personalización</h3>
                  <p>Soluciones construidas según los requerimientos de cada negocio.</p>
                </div>
                <span className="value-arrow">↗</span>
              </div>
              <div className="value-item">
                <span>02</span>
                <div>
                  <h3>Acompañamiento</h3>
                  <p>Asesoría, implementación y soporte durante el proceso.</p>
                </div>
                <span className="value-arrow">↗</span>
              </div>
              <div className="value-item">
                <span>03</span>
                <div>
                  <h3>Desarrollo modular</h3>
                  <p>Posibilidad de ampliar las funcionalidades por etapas.</p>
                </div>
                <span className="value-arrow">↗</span>
              </div>
              <div className="value-item">
                <span>04</span>
                <div>
                  <h3>Enfoque empresarial</h3>
                  <p>La tecnología al servicio de la gestión y la productividad.</p>
                </div>
                <span className="value-arrow">↗</span>
              </div>
            </div>
          </div>
        </section>

        <section className="process-section" id="proceso">
          <div className="container">
            <div className="process-heading">
              <span className="section-kicker">04 / NUESTRA METODOLOGÍA</span>
              <h2>De una necesidad<br />a una <span>solución real.</span></h2>
              <p>
                Un proceso de trabajo claro, desde la primera conversación
                hasta la implementación.
              </p>
            </div>

            <div className="process-grid">
              {steps.map((step) => (
                <article className="process-card" key={step.number}>
                  <span className="process-number">{step.number}</span>
                  <div className="process-marker"></div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="section-kicker">05 / HABLEMOS DE TU PROYECTO</span>
              <h2>
                Tu próxima
                <br />
                solución comienza
                <br />
                <span>con una conversación.</span>
              </h2>
              <p>
                Cuéntanos qué necesita tu negocio. Analizaremos tu solicitud
                para conocer mejor tu proyecto y sus posibilidades.
              </p>

              <div className="contact-detail">
                <span className="contact-detail-icon">⌖</span>
                <div>
                  <small>UBICACIÓN</small>
                  <strong>Santiago de Cali, Colombia</strong>
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              {submitted ? (
                <div className="form-success">
                  <span>✓</span>
                  <h3>¡Gracias por contactarnos!</h3>
                  <p>
                    Tu formulario se ha validado correctamente en esta
                    demostración. Próximamente conectaremos el envío
                    de solicitudes.
                  </p>
                  <button onClick={() => setSubmitted(false)} className="text-link">
                    Enviar otra solicitud ↗
                  </button>
                </div>
              ) : (
                <>
                  <div className="form-heading">
                    <span>FORMULARIO DE CONTACTO</span>
                    <h3>Cuéntanos tu idea.</h3>
                    <p>Los campos marcados con * son obligatorios.</p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="form-row">
                      <label>
                        Nombre *
                        <input type="text" name="name" placeholder="Tu nombre" required />
                      </label>
                      <label>
                        Empresa
                        <input type="text" name="company" placeholder="Nombre del negocio" />
                      </label>
                    </div>

                    <div className="form-row">
                      <label>
                        Correo electrónico *
                        <input type="email" name="email" placeholder="correo@empresa.com" required />
                      </label>
                      <label>
                        Teléfono *
                        <input type="tel" name="phone" placeholder="+57 300 000 0000" required />
                      </label>
                    </div>

                    <label>
                      ¿Qué solución necesitas? *
                      <select name="service" required defaultValue="">
                        <option value="" disabled>Selecciona un servicio</option>
                        <option>Desarrollo de software a medida</option>
                        <option>Gestión de inventarios y ventas</option>
                        <option>Gestión de clientes</option>
                        <option>Informes administrativos</option>
                        <option>Automatización e integración</option>
                        <option>Otro proyecto</option>
                      </select>
                    </label>

                    <label>
                      Cuéntanos sobre tu proyecto *
                      <textarea
                        name="message"
                        rows="4"
                        placeholder="Describe brevemente qué necesita tu negocio..."
                        required
                      ></textarea>
                    </label>

                    <label className="privacy-label">
                      <input type="checkbox" required />
                      <span>
                        Acepto el tratamiento de mis datos para gestionar
                        esta solicitud.
                      </span>
                    </label>

                    <button type="submit" className="button button-primary form-submit">
                      Enviar solicitud <span>↗</span>
                    </button>
                    <small className="form-disclaimer">
                      Formulario de demostración. El envío real se habilitará
                      en una siguiente etapa.
                    </small>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">            
            <a href="#inicio" className="brand footer-brand">
              <img
                src="/logo-nexogestion.webp"
                alt="Logo de NexoGestión Cali"
                className="brand-logo"
              />
              <span className="brand-name">
                NexoGestión<span> Cali</span>
              </span>
            </a>
            <p>Software a la medida para tu negocio.</p>
            <a href="#inicio" className="back-top">Volver arriba ↑</a>
          </div>

          <div className="social-links">
            <a
              href="https://www.youtube.com/@nexogestioncali"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61597123290272"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} NexoGestión Cali.</span>
            <span>Soluciones tecnológicas para empresas.</span>
            <span>Santiago de Cali, Colombia.</span>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App