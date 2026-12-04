import { useEffect, useRef, useState } from 'react'

const copy = {
  es: {
    nav: ['Trabajo', 'Historia', 'Clientes', 'Habilidades'],
    status: 'Open to work',
    role: 'Productora creativa · Escritora · Project Manager',
    intro: 'Ideas que convierten atención en comunidad.',
    work: 'Trabajo seleccionado',
    story: 'Mi historia',
    skills: 'Lo que hago',
    clients: 'Clientes independientes',
    clientsIntro: 'Trabajo freelance con marcas y medios que buscan una voz clara, una estrategia sólida y una comunidad real.',
    about: 'Soy una profesional creativa especializada en producción, escritura y gestión de proyectos digitales. Transformé objetivos de marca en contenidos que encontraron a su audiencia.',
    connect: '¿Armamos algo juntos?',
    talk: 'Hablemos',
    original: 'Ver portfolio original',
    view: 'Ver proyecto',
  },
  en: {
    nav: ['Work', 'Story', 'Clients', 'Skills'],
    status: 'Open to work',
    role: 'Creative Producer · Writer · Project Manager',
    intro: 'Ideas that turn attention into community.',
    work: 'Selected work',
    story: 'My story',
    skills: 'What I do',
    clients: 'Independent clients',
    clientsIntro: 'Freelance work with brands and media looking for a clear voice, a solid strategy and a real community.',
    about: 'I am a creative professional specializing in production, writing and digital project management. I turned brand goals into content that found its audience.',
    connect: 'Shall we make something together?',
    talk: 'Let’s talk',
    original: 'View original portfolio',
    view: 'View project',
  },
}

const projects = [
  {
    name: 'Blue Foxes',
    tag: 'ENTERTAINMENT',
    color: '#ff5a36',
    es: 'Guiones y estrategias de contenido para ecosistemas digitales de alto tráfico: YouTube, Facebook y Snapchat.',
    en: 'Entertainment scripts and content strategies for high-traffic digital ecosystems across YouTube, Facebook and Snapchat.',
    videos: ['rPcsGL_JGX4', 'MZhHk7Y0_2s'],
  },
  {
    name: 'The Walt Disney Company',
    subname: 'RADIO DISNEY',
    tag: 'DIGITAL · LATAM',
    color: '#315cff',
    es: 'Lideré la estrategia digital regional de The Walt Disney Company — Radio Disney Argentina y supervisé los canales digitales en Latinoamérica. Formé parte del equipo que lanzó las primeras cuentas digitales de Radio Disney en redes sociales y desarrollé la estrategia comunicacional y comunitaria desde cero.',
    en: 'I led the regional digital strategy for The Walt Disney Company — Radio Disney Argentina and supervised digital channels across Latin America. I was part of the team that launched Radio Disney’s first digital social accounts and built the communication strategy and community from the ground up.',
    videos: ['mcDRUmeems0'],
  },
  {
    name: 'Social Strategy',
    tag: 'COMMUNITY',
    color: '#d8ff4f',
    es: 'Estrategias basadas en datos para Facebook, Instagram y YouTube: crecimiento, engagement y consistencia de marca.',
    en: 'Data-driven strategies for Facebook, Instagram and YouTube, focused on growth, engagement and brand consistency.',
    videos: [],
  },
]

const independentClients = ['Mostaza', 'Radio Nacional', 'Canal 9', 'Oxean', 'Doggy Style']

const skills = [
  ['Creative production', 'Producción creativa'],
  ['Content strategy', 'Estrategia de contenido'],
  ['Scriptwriting', 'Guion'],
  ['Project management', 'Gestión de proyectos'],
  ['Social media', 'Redes sociales'],
  ['Community growth', 'Crecimiento de comunidades'],
]

function Arrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>
}

export default function App() {
  const [lang, setLang] = useState('es')
  const [menu, setMenu] = useState(false)
  const [spot, setSpot] = useState({ x: 50, y: 50 })
  const cursorRef = useRef(null)
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang === 'es' ? 'es-AR' : 'en'
  }, [lang])

  useEffect(() => {
    const move = (event) => {
      setSpot({ x: event.clientX, y: event.clientY })
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
      }
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  const tilt = (event) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${y * -5}deg) translateY(-5px)`
  }

  const resetTilt = (event) => {
    event.currentTarget.style.transform = ''
  }

  return (
    <main style={{ '--spot-x': `${spot.x}px`, '--spot-y': `${spot.y}px` }}>
      <div className="cursor" ref={cursorRef} aria-hidden="true" />

      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Rocío Mouro, inicio">
          <span>R</span><b>M</b>
        </a>
        <button className="menuButton" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Abrir menú">
          <i /><i />
        </button>
        <div className={`navLinks ${menu ? 'open' : ''}`}>
          <a href="#work" onClick={() => setMenu(false)}>01 <span>{t.nav[0]}</span></a>
          <a href="#story" onClick={() => setMenu(false)}>02 <span>{t.nav[1]}</span></a>
          <a href="#clients" onClick={() => setMenu(false)}>03 <span>{t.nav[2]}</span></a>
          <a href="#skills" onClick={() => setMenu(false)}>04 <span>{t.nav[3]}</span></a>
        </div>
        <button className="language" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} aria-label="Cambiar idioma">
          {lang === 'es' ? 'EN' : 'ES'} <span>↗</span>
        </button>
      </nav>

      <section className="hero" id="top">
        <div className="heroCopy">
          <p className="status"><i /> {t.status}</p>
          <p className="role">{t.role}</p>
          <h1><span>Rocío</span><em>Mouro</em></h1>
          <p className="intro">{t.intro}</p>
        </div>

        <div className="portraitWrap" onPointerMove={tilt} onPointerLeave={resetTilt}>
          <div className="portraitHalo haloOne" /><div className="portraitHalo haloTwo" />
          <div className="portraitFrame">
            <img src={`${import.meta.env.BASE_URL}foto-rocio-mouro.svg`} alt="Rocío Mouro" />
          </div>
          <span className="sticker stickerTop" aria-hidden="true">
            <svg width="52" height="52" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 18h32v22H8z" />
              <path d="m8 18 3-10h31l-3 10" />
              <path d="m17 8 6 10m5-10 6 10m4-10 3 6" />
              <path d="M15 27h18" />
            </svg>
          </span>
          <span className="sticker stickerSide" aria-hidden="true">
            <svg width="52" height="52" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 10h25a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H21l-9 7v-7H8a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5Z" />
              <path d="M14 19h17m-17 6h12" />
              <path d="M38 17h2a5 5 0 0 1 5 5v13l-7-5" />
            </svg>
          </span>
        </div>

        <a className="downButton" href="#work" aria-label={t.work}>↓</a>
      </section>

      <div className="marquee" aria-hidden="true">
        <div><span>PRODUCCIÓN</span><b>✦</b><span>STORYTELLING</span><b>✦</b><span>ESTRATEGIA</span><b>✦</b><span>COMUNIDADES</span><b>✦</b><span>PRODUCCIÓN</span><b>✦</b><span>STORYTELLING</span></div>
      </div>

      <section className="work" id="work">
        <header className="sectionTitle">
          <p>01 — {t.work}</p>
          <h2>Hecho para<br /><em>conectar.</em></h2>
        </header>

        <div className="projectGrid">
          {projects.map((project, index) => (
            <article
              className={`projectCard card${index + 1}`}
              key={project.name}
              style={{ '--card': project.color }}
              onPointerMove={tilt}
              onPointerLeave={resetTilt}
            >
              <div className="projectTop"><span>0{index + 1}</span><b>{project.tag}</b></div>
              <div className="projectMedia">
                {project.videos.length ? project.videos.map((id) => (
                  <iframe key={id} src={`https://www.youtube-nocookie.com/embed/${id}`} title={`${project.name} video`} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                )) : <div className="socialOrbit"><span>IG</span><span>YT</span><span>FB</span></div>}
              </div>
              <div className="projectCopy">
                <h3>{project.name}{project.subname && <small>{project.subname}</small>}</h3>
                <p>{lang === 'es' ? project.es : project.en}</p>
                {project.videos[0] && <a href={`https://www.youtube.com/watch?v=${project.videos[0]}`} target="_blank" rel="noreferrer">{t.view} <Arrow /></a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="story" id="story">
        <div className="storyLabel"><p>02 — {t.story}</p><span>●</span></div>
        <div className="storyContent">
          <h2>{t.about}</h2>
          <div className="timeline">
            <article>
              <span>01</span><h3>Blue Foxes</h3><p>{lang === 'es' ? 'Productora y guionista' : 'Producer & writer'}</p>
            </article>
            <article>
              <span>02</span><h3>The Walt Disney Company — Radio Disney</h3><p>{lang === 'es' ? 'Lanzamiento de las primeras cuentas digitales y estrategia comunicacional desde cero' : 'Launch of the first digital accounts and communication strategy from the ground up'}</p>
            </article>
            <article>
              <span>03</span><h3>Radio Nacional</h3><p>{lang === 'es' ? 'Participación en el lanzamiento de las primeras redes sociales y creación de comunidad desde cero' : 'Part of the launch of the first social accounts and community-building from the ground up'}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="clients" id="clients">
        <header className="clientsHeader">
          <p>03 — {t.clients}</p>
          <h2>{t.clientsIntro}</h2>
        </header>
        <div className="clientGrid">
          {independentClients.map((client, index) => (
            <article key={client}>
              <span>0{index + 1}</span>
              <h3>{client}</h3>
              <i>✦</i>
            </article>
          ))}
        </div>
      </section>

      <section className="skills" id="skills">
        <header className="sectionTitle skillsTitle">
          <p>04 — {t.skills}</p>
          <h2>De la idea al<br /><em>impacto.</em></h2>
        </header>
        <div className="skillGrid">
          {skills.map(([en, es], index) => (
            <article key={en}>
              <span>0{index + 1}</span>
              <h3>{lang === 'es' ? es : en}</h3>
              <i>↗</i>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <p>PORTFOLIO 2026 — BUENOS AIRES</p>
        <h2>{t.connect}</h2>
        <a className="contactButton" href="https://canva.link/p847ojhrewh9c76" target="_blank" rel="noreferrer">
          {t.talk}<span>↗</span>
        </a>
        <div className="footerBottom"><span>© Rocío Mouro</span><a href="#top">Volver arriba ↑</a></div>
      </footer>
    </main>
  )
}
