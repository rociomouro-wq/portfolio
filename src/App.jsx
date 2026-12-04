import { useEffect, useRef, useState } from 'react'

const copy = {
  es: {
    nav: ['Trabajo', 'Historia', 'Clientes', 'Habilidades'],
    navLabel: 'Navegación principal',
    home: 'Rocío Mouro, inicio',
    menu: 'Abrir menú',
    selectLanguage: 'Elegir idioma',
    documentTitle: 'Rocío Mouro, Productora Creativa',
    video: 'video',
    status: 'Disponible para nuevos proyectos',
    role: 'Productora creativa, escritora y gerente de proyectos',
    intro: 'Ideas que convierten atención en comunidad.',
    work: 'Trabajo seleccionado',
    workTitle: ['Hecho para', 'conectar.'],
    story: 'Mi historia',
    skills: 'Lo que hago',
    skillsTitle: ['De la idea al', 'impacto.'],
    clients: 'Clientes anteriores',
    clientsIntro: 'Marcas, medios y profesionales con quienes trabajé en estrategia de contenido, copywriting y producción digital.',
    about: 'Soy una profesional creativa especializada en producción, escritura y gestión de proyectos digitales. Transformé objetivos de marca en contenidos que encontraron a su audiencia.',
    marquee: ['PRODUCCIÓN', 'STORYTELLING', 'ESTRATEGIA', 'COMUNIDADES'],
    timelineRoles: [
      'Productora y guionista',
      'Lanzamiento de las primeras cuentas digitales y estrategia comunicacional desde cero',
      'Participación en el lanzamiento de las primeras redes sociales y creación de comunidad desde cero',
    ],
    connect: '¿Armamos algo juntos?',
    talk: 'Hablemos',
    original: 'Ver portfolio original',
    view: 'Ver proyecto',
    visit: 'Visitar cliente',
    footerLine: 'PORTFOLIO 2026, BUENOS AIRES',
    backToTop: 'Volver arriba',
  },
  en: {
    nav: ['Work', 'Story', 'Clients', 'Skills'],
    navLabel: 'Primary navigation',
    home: 'Rocío Mouro, home',
    menu: 'Open menu',
    selectLanguage: 'Choose language',
    documentTitle: 'Rocío Mouro, Creative Producer',
    video: 'video',
    status: 'Open to work',
    role: 'Creative producer, writer, and project manager',
    intro: 'Ideas that turn attention into community.',
    work: 'Selected work',
    workTitle: ['Made to', 'connect.'],
    story: 'My story',
    skills: 'What I do',
    skillsTitle: ['From idea to', 'impact.'],
    clients: 'Previous clients',
    clientsIntro: 'Brands, media outlets and professionals I worked with on content strategy, copywriting and digital production.',
    about: 'I am a creative professional specializing in production, writing and digital project management. I turned brand goals into content that found its audience.',
    marquee: ['PRODUCTION', 'STORYTELLING', 'STRATEGY', 'COMMUNITIES'],
    timelineRoles: [
      'Producer and writer',
      'Launched the first digital accounts and built the communication strategy from the ground up',
      'Helped launch the first social accounts and build the community from the ground up',
    ],
    connect: 'Shall we make something together?',
    talk: 'Let’s talk',
    original: 'View original portfolio',
    view: 'View project',
    visit: 'Visit client',
    footerLine: 'PORTFOLIO 2026, BUENOS AIRES',
    backToTop: 'Back to top',
  },
  pt: {
    nav: ['Trabalhos', 'História', 'Clientes', 'Habilidades'],
    navLabel: 'Navegação principal',
    home: 'Rocío Mouro, início',
    menu: 'Abrir menu',
    selectLanguage: 'Escolher idioma',
    documentTitle: 'Rocío Mouro, Produtora Criativa',
    video: 'vídeo',
    status: 'Disponível para novos projetos',
    role: 'Produtora criativa, escritora e gerente de projetos',
    intro: 'Ideias que transformam atenção em comunidade.',
    work: 'Trabalhos selecionados',
    workTitle: ['Feito para', 'conectar.'],
    story: 'Minha história',
    skills: 'O que eu faço',
    skillsTitle: ['Da ideia ao', 'impacto.'],
    clients: 'Clientes anteriores',
    clientsIntro: 'Marcas, veículos de comunicação e profissionais com quem trabalhei em estratégia de conteúdo, redação publicitária e produção digital.',
    about: 'Sou uma profissional criativa especializada em produção, escrita e gestão de projetos digitais. Transformei objetivos de marca em conteúdos que encontraram seu público.',
    marquee: ['PRODUÇÃO', 'STORYTELLING', 'ESTRATÉGIA', 'COMUNIDADES'],
    timelineRoles: [
      'Produtora e roteirista',
      'Lançamento das primeiras contas digitais e criação da estratégia de comunicação do zero',
      'Participação no lançamento das primeiras redes sociais e na criação da comunidade do zero',
    ],
    connect: 'Vamos criar algo juntos?',
    talk: 'Entre em contato',
    original: 'Ver portfólio original',
    view: 'Ver projeto',
    visit: 'Conhecer cliente',
    footerLine: 'PORTFÓLIO 2026, BUENOS AIRES',
    backToTop: 'Voltar ao topo',
  },
}

const languages = [
  { code: 'es', label: 'ES', name: 'Español, Argentina' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'pt', label: 'PT', name: 'Português, Brasil' },
]

const projects = [
  {
    id: 'blue-foxes',
    name: { es: 'Blue Foxes', en: 'Blue Foxes', pt: 'Blue Foxes' },
    tag: { es: 'ENTRETENIMIENTO', en: 'ENTERTAINMENT', pt: 'ENTRETENIMENTO' },
    color: '#ff5a36',
    es: 'Desarrollé y produje guiones de entretenimiento y estrategias de contenido para canales digitales de alto tráfico. Trabajé con The Noisy Dish, Binge Society y Smart News, adaptando piezas para YouTube, Facebook y Snapchat.',
    en: 'I developed and produced entertainment scripts and content strategies for high traffic digital channels. I worked with The Noisy Dish, Binge Society and Smart News, adapting content for YouTube, Facebook and Snapchat.',
    pt: 'Desenvolvi e produzi roteiros de entretenimento e estratégias de conteúdo para canais digitais de grande alcance. Trabalhei com The Noisy Dish, Binge Society e Smart News, adaptando conteúdos para YouTube, Facebook e Snapchat.',
    videos: ['rPcsGL_JGX4', 'MZhHk7Y0_2s'],
  },
  {
    id: 'radio-disney',
    name: { es: 'The Walt Disney Company', en: 'The Walt Disney Company', pt: 'The Walt Disney Company' },
    subname: 'RADIO DISNEY',
    tag: { es: 'DIGITAL, LATAM', en: 'DIGITAL, LATAM', pt: 'DIGITAL, AMÉRICA LATINA' },
    color: '#315cff',
    es: 'Acompañé el lanzamiento de las primeras cuentas sociales de Radio Disney Argentina y desarrollé su estrategia de comunicación y comunidad desde cero. Ejecuté la estrategia regional de contenidos y supervisé canales digitales en Latinoamérica. También ideé y produje contenido original, representé a la marca en coberturas y eventos en vivo, y coordiné artistas, equipos internos, socios y materiales audiovisuales según los calendarios y tiempos de aire.',
    en: 'I helped launch Radio Disney Argentina’s first social accounts and built its communication strategy and community from the ground up. I delivered the regional content strategy and supervised digital channels across Latin America. I also developed original content, represented the brand during live coverage and events, and coordinated artists, internal teams, partners and audiovisual assets around broadcast schedules and deadlines.',
    pt: 'Participei do lançamento das primeiras contas sociais da Radio Disney Argentina e desenvolvi do zero sua estratégia de comunicação e comunidade. Executei a estratégia regional de conteúdo e supervisionei canais digitais na América Latina. Também criei e produzi conteúdo original, representei a marca em coberturas e eventos ao vivo e coordenei artistas, equipes internas, parceiros e materiais audiovisuais conforme os calendários e horários de transmissão.',
    videos: ['mcDRUmeems0'],
  },
  {
    id: 'social-strategy',
    name: { es: 'Estrategia social', en: 'Social Strategy', pt: 'Estratégia social' },
    tag: { es: 'COMUNIDAD', en: 'COMMUNITY', pt: 'COMUNIDADE' },
    color: '#d8ff4f',
    es: 'Planifiqué y ejecuté estrategias para Facebook, Instagram y YouTube con foco en crecimiento de comunidad, interacción y consistencia de marca. El trabajo incluyó calendarios editoriales, copywriting, guiones y producción de contenido, seguimiento de métricas y reportes, comunicación con clientes y coordinación de equipos creativos. Organicé tareas, cronogramas y entregas con Trello y Monday, y desarrollé prototipos digitales interactivos con HTML, CSS, JavaScript, Datawrapper y Canva desde el concepto hasta su publicación.',
    en: 'I planned and delivered strategies across Facebook, Instagram and YouTube, focused on community growth, engagement and brand consistency. The work included editorial calendars, copywriting, scripts and content production, performance tracking and reporting, client communication, and creative team coordination. I organized tasks, schedules and deliverables with Trello and Monday, and developed interactive digital prototypes with HTML, CSS, JavaScript, Datawrapper and Canva from concept to launch.',
    pt: 'Planejei e executei estratégias para Facebook, Instagram e YouTube, com foco no crescimento da comunidade, no engajamento e na consistência da marca. O trabalho incluiu calendários editoriais, redação publicitária, roteiros e produção de conteúdo, acompanhamento de métricas e relatórios, comunicação com clientes e coordenação de equipes criativas. Organizei tarefas, cronogramas e entregas com Trello e Monday, e desenvolvi protótipos digitais interativos com HTML, CSS, JavaScript, Datawrapper e Canva, do conceito à publicação.',
    videos: [],
  },
]

const clients = [
  {
    name: 'Radio Nacional',
    url: 'https://www.instagram.com/nacionalam870/?hl=es',
    logo: 'https://cdn.radionacional.com.ar/reproductor/images/Logo_AM870_b.png',
    logoClass: 'clientLogoRadio',
    es: 'Redes sociales',
    en: 'Social media',
    pt: 'Redes sociais',
  },
  {
    name: 'Mostaza',
    url: 'https://www.instagram.com/mostazaok/?hl=es',
    logo: 'https://www.mostazaweb.com.ar/wp-content/uploads/2022/04/cropped-Web-png.png',
    es: 'Redes sociales',
    en: 'Social media',
    pt: 'Redes sociais',
  },
  {
    name: 'El Nueve',
    url: 'https://www.elnueve.com.ar',
    logo: 'https://www.elnueve.com.ar/logo/logotipoC9.png',
    logoClass: 'clientLogoElNueve',
    es: 'Producción creativa y guion',
    en: 'Creative production and scriptwriting',
    pt: 'Produção criativa e roteiros',
  },
  {
    name: 'Oxean Cross',
    url: 'https://oxeancross.com',
    logo: 'https://oxeancross.com/wp-content/uploads/2019/11/logo-oxean-redes.png',
    es: 'Comunicación interna',
    en: 'Internal communication',
    pt: 'Comunicação interna',
  },
  {
    name: 'Doggy Style',
    url: 'https://www.instagram.com/doggystyleok',
    logo: 'https://landing.doggystyle.com.ar/wp-content/uploads/2024/12/Logo-Chapitas-Doggy-Style.png',
    es: 'Redes sociales',
    en: 'Social media',
    pt: 'Redes sociais',
  },
  {
    name: 'Panadería Santa Julia',
    url: 'https://www.instagram.com/santajuliapanaderia/',
    logo: 'https://scontent.cdninstagram.com/v/t51.82787-19/851829379_18384492823231620_3982195483426545249_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=104&ig_cache_key=GIPixTKEvBpMmVBBAGHezY_xmUM3bmNDAQAB1501500j-ccb7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy40MjQuQzMifQ%3D%3D&_nc_ohc=RVpBhUWHmfcQ7kNvwFxrQW0&_nc_oc=AdrQE2fS9kYQNvCewMiVEcUiBB4ArnR1LFKcEW12ciOtmbudUctzmfqfveWUumNI8ozNFSyUWGxYBMT3dd-WgxmR&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=lNafiP6jTL2hK6XYQY-Mtw&_nc_ss=7b70f&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQXjzevx-VADtyWTNbeEJugXuwL7d2bHJaKL25I-wUh7NA&oe=6B18D7B4',
    logoClass: 'clientLogoCover',
    es: 'Redes sociales',
    en: 'Social media',
    pt: 'Redes sociais',
  },
  {
    name: 'Sir Hope',
    url: 'https://www.instagram.com/sirhope_/?hl=es',
    logo: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/7QCEUGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAGgcAigAYkZCTUQwYTAwMGE4MDAxMDAwMGJkMDIwMDAwODAwMzAwMDBlMDAzMDAwMDFmMDQwMDAwNWQwNDAwMDA2ODA1MDAwMGMxMDUwMDAwNTkwNjAwMDBiMzA2MDAwMGQzMDgwMDAwAP/bAIQABQYGCwgLCwsLCw0LCwsNDg4NDQ4ODw0ODg4NDxAQEBEREBAQEA8TEhMPEBETFBQTERMWFhYTFhUVFhkWGRYWEgEFBQUKBwoICQkICwgKCAsKCgkJCgoMCQoJCgkMDQsKCwsKCw0MCwsICwsMDAwNDQwMDQoLCg0MDQ0MExQTExOc/8IAEQgAlgCWAwEiAAIRAQMRAf/EAEsAAAMAAwEAAAAAAAAAAAAAAAABAgMEBgUQAAIBAgQEBAUDBAMAAAAAAAERACExAhAgQQMwUWEScYGRE0BQofAEscEUMtHhImLx/9oADAMBAAIAAwAAAAEcmPNRIOnDBiAbkY2kOkgTcgUlkHjGhIkJoQhkg6cgNyDokZRIFJANyCbmmQBKABghGVxuj1Dobk5p7/n3TAaFSBJgkwDGAkxCY0Bm6zkugxV71aOziwa/J+z52TY0GqzCVSNAnA0wxgKRppiAPR9LwOoxZJz3gxVOp7XKXOllxPOssSh0gcjmgxjCE2DQ2C9Lz8w+qzYnrY8fK9dzGWtRUZalWgQA5uaUymCGU2mxtDB9L63CZMWLruQkuk2Xcq0iUyXLqQSocMBtiAYDGHqzPlPJidMQwEwU0kIBMG3IAxNCG83vyX73i+to+Zrcx1/n5M/Hz0nh7e7rVFUNOh41uac36eLRHr0kGR7OqKup8zyTGtvquKJw9Zl44g7bR5cdu8Zs5NnP55OXe0Qc/wD/2gAIAQEAAQUC+iYcPiJC+m4cRwk1+TwcPxQfphP6YTHwTh5+EOYBBDMU4oR5uGfE8MwccTHxFDxXOJgPO4Br4HBw1MYc+EZjph5uEo8HE5jxw4jPH4pxcXP4ONS8UxYlMd+dgv4VGZhwzi/3c/gccGKcTiDACX8iz9GH6bFDhI+RwcIYcUx8Nz4B52DAcUwcEYJgxuDFMRMGEviYPHMeDw6Blh4THGweE54cLmA+GfqMbODF4YC4cRMAxQCccPPwxZf/2gAIAQMAAT8B5r5Xh3niGa1DD4rQ8PE14TPhnDfI6sGM4aifEOJYvwTFxDjvtBCdfjmEvQtJ4fQzBh8PJxYwLlR8n9Qzin6d4b2zAngni/5LzywxTi8MHaWEwXgESy//2gAIAQIAAT8B+XanxBAXyOJlw+RxBAJwxyCIpw4uQeHMOFcnFiAuYC+RixqY71mB4ZhxPN5mYRWcXCKZC+j/2gAIAQEABj8C+iIfTmPr3lzl1ycGWLnPMUyXyZ54lMnD8gsV/lL/AFs9udSMwnNy1db/AOyi1LO8/u+3I//aAAgBAQABPyH6IQFwlBlCEIg3BR9OSPogBcFRGIkmpqfkhD9om8cPflYFRHzmAIBQcg0gKFudfAVBEMQSJ9oFaNwmxQxkVuKMHNrej7KAwd4ZCoBPVrecO9SHQ3YD7G8eS5ZBBcT3keEKxfoQIhmdl1n66HyGEYAEV5XcKbXygXLvnkvOjDQx+0Cai3ebr0n3OtckI5dRsYZrD23jBJuczCOaBWIephZLNTrEcXyYg1gOm8KDt2j1i3KGoB06yjNgPeATyhhIVXZ5whX1KKHTRfdtK4MjeCMHWKnSQImvtOkDqEJfoCPtFTXD3i8vZ6L6AoUIBqKHKkMEbgIutZ/4idUuABZAQQJNJ//aAAwDAQACAAMAAAAQPOrrnmTjCqdz/j2tsenorpPiYkNZaCwMoLX2DiHj/jXQWQiuTqj0/VxYfZ0jXJzCqtw2UIzeGVZiLBfgS5vbD3xtVoSwgwDzDBwh/9oACAEDAAE/ENLjyehzogyfbJ6QF11ft5zYeShhaS0VHp2EEEmGw6+W0VFjaDdr+0AgZLQd/csoSiIEWUbN7BQQ+sAdj75MZqCPtYWrWV3a+hoos3locS6k3zFdoh1Ptm8kKG6wAbF5uOLMlfl4RD2pK6gEKMi/pBX/ABBGTz/aM2xfYRkDMO7ciIiaus8j1AMrhhiBSOf/2gAIAQIAAT8Q0DQ9Tjj1lFZ+SgagY49Voi2YhJ1jgOrfyap7KGDSBHgztMGpHbIRoAiy6ZWjrJaLKBwFheZGkHeekIk6oZT07wPm6RwnIciQyhxJVytZE5f/2gAIAQEAAT8Q0PNwHNxxxxxxx8ggihpyXFbWwM7k2gmkVUdSRrbW4S+UGQ1AOnWELt2yrFEYojFFFFyDnI7E0fWEwxyTqTeACIRZAckaKB3lafd3PlKdi61UFHV2MGmh77jSPIOXSR18oICCA2gIAEASlF0VVBAIuSciQn89ZuJFwaf7gExkEP7O8ViTFS/3pD5oqNB+fxEwAA4BCIfuBcS2CHliZsh9VX3DEChFlRuxSKjth1O0Ive5+N41SO5uJ9z8oXn8oASQBCUOoZqXRFiJNIVJ2dYNC23oDCqpE6oQZdjKyXt3VX2gD3jPWMwH1yOoYosug5oArGAoDzvBAADJoA3JhDtBA+kUPlH20GLIDJQiCPpsr8rQMuxurdO0fEK7Eu99OkD7z311aAIoosg0AVBQ9XY+cAdnKxhqm55CEuJJMAyCbkAEQ0AaBkQ4JQLZAH7wiiklySz7nJZmEKFk6shLR5OGDQNBrnuHXItRzABlQAbxzEe5DgGDIwQZCGKEZDWIYCpJDzMpgyMSS6qmMCgWIRAjQEEdCIOjsHuHR6wxkAiKEHbIQZmBAI6DD6KblQIpvASoB5f5huWD+2n8S46TdI+piQqRZSDJmxOP7bwsrDY5DLdT7bSq/lUFRxHhdyOzgF2vkREoKpZgLzgn9iOwViNmf9R3tNxsYJlAMdf9QmyBcIUFduzDDoOyrGHuyD3EVY+dQwUKP//Z',
    logoClass: 'clientLogoCover',
    es: 'Artista',
    en: 'Artist',
    pt: 'Artista',
  },
  {
    name: 'My Passion Us',
    url: 'https://www.instagram.com/mypassionus/',
    logo: 'https://scontent.cdninstagram.com/v/t51.82787-19/671866596_18107893835299197_6058647610519164521_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=109&ig_cache_key=GOTeCyh9_a6TCFVAAGmWQ9TmoxRUbmNDAQAB1501500j-ccb7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDAwLkMzIn0%3D&_nc_ohc=bqt4A9oPqgYQ7kNvwHavUwn&_nc_oc=AdouLNvcWlJ_vkEvQ2P8tzu-nwAPcLKN1LGc4I-DV9aZbFZ93NM07aZbFZ93NMNhS_5lY_p2Hk7WqXV_Zg&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=dEBM8xxZp12iW_Bd14cmMA&_nc_ss=7b70f&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQVCw-0Nsee4DUTPOnF2gZwJoSmW7LNgc8JN-GTrIuyVNQ&oe=6B18C9F8',
    logoClass: 'clientLogoCover',
    es: 'Accesorios y fan gear',
    en: 'Fan gear and accessories',
    pt: 'Acessórios e produtos para fãs',
  },
]

const skills = [
  ['Creative production', 'Producción creativa', 'Produção criativa'],
  ['Content strategy', 'Estrategia de contenido', 'Estratégia de conteúdo'],
  ['Scriptwriting', 'Guion', 'Roteiros'],
  ['Project management', 'Gestión de proyectos', 'Gestão de projetos'],
  ['Social media', 'Redes sociales', 'Redes sociais'],
  ['Community growth', 'Crecimiento de comunidades', 'Crescimento de comunidades'],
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
    document.documentElement.lang = lang === 'es' ? 'es-AR' : lang === 'pt' ? 'pt-BR' : 'en'
    document.title = t.documentTitle
  }, [lang, t.documentTitle])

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

      <nav className="nav" aria-label={t.navLabel}>
        <a className="brand" href="#top" aria-label={t.home}>
          <span>R</span><b>M</b>
        </a>
        <button className="menuButton" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={t.menu}>
          <i /><i />
        </button>
        <div className={`navLinks ${menu ? 'open' : ''}`}>
          <a href="#work" onClick={() => setMenu(false)}>01 <span>{t.nav[0]}</span></a>
          <a href="#story" onClick={() => setMenu(false)}>02 <span>{t.nav[1]}</span></a>
          <a href="#clients" onClick={() => setMenu(false)}>03 <span>{t.nav[2]}</span></a>
          <a href="#skills" onClick={() => setMenu(false)}>04 <span>{t.nav[3]}</span></a>
        </div>
        <div className="language" role="group" aria-label={t.selectLanguage}>
          {languages.map((language) => (
            <button
              className="languageOption"
              type="button"
              key={language.code}
              aria-label={language.name}
              aria-pressed={lang === language.code}
              onClick={() => setLang(language.code)}
            >
              {language.label}
            </button>
          ))}
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="heroCopy">
          <p className="status"><i /> {t.status}</p>
          <p className="role">{t.role}</p>
          <h1><span>Rocío</span><em>Mouro</em></h1>
          <p className="intro">{t.intro}</p>
        </div>

        <div className="portraitWrap">
          <div className="portraitHalo haloOne" /><div className="portraitHalo haloTwo" />
          <div className="portraitFrame">
            <img src={`${import.meta.env.BASE_URL}foto-rocio-mouro.jpg`} alt="Rocío Mouro" />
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
        <div>
          {[...t.marquee, ...t.marquee.slice(0, 2)].flatMap((word, index) => [
            <span key={`word-${index}`}>{word}</span>,
            <b key={`star-${index}`}>✦</b>,
          ])}
        </div>
      </div>

      <section className="work" id="work">
        <header className="sectionTitle">
          <p>01. {t.work}</p>
          <h2>{t.workTitle[0]}<br /><em>{t.workTitle[1]}</em></h2>
        </header>

        <div className="projectGrid">
          {projects.map((project, index) => (
            <article
              className={`projectCard card${index + 1}`}
              key={project.id}
              style={{ '--card': project.color }}
              onPointerMove={tilt}
              onPointerLeave={resetTilt}
            >
              <div className="projectTop"><span>0{index + 1}</span><b>{project.tag[lang]}</b></div>
              <div className="projectMedia">
                {project.videos.length ? project.videos.map((id) => (
                  <iframe key={id} src={`https://www.youtube-nocookie.com/embed/${id}`} title={`${project.name[lang]} ${t.video}`} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                )) : <div className="socialOrbit"><span>IG</span><span>YT</span><span>FB</span></div>}
              </div>
              <div className="projectCopy">
                <h3>{project.name[lang]}{project.subname && <small>{project.subname}</small>}</h3>
                <p>{project[lang]}</p>
                {project.videos[0] && <a href={`https://www.youtube.com/watch?v=${project.videos[0]}`} target="_blank" rel="noreferrer">{t.view} <Arrow /></a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="story" id="story">
        <div className="storyLabel"><p>02. {t.story}</p><span>●</span></div>
        <div className="storyContent">
          <h2>{t.about}</h2>
          <div className="timeline">
            <article>
              <span>01</span><h3>Blue Foxes</h3><p>{t.timelineRoles[0]}</p>
            </article>
            <article>
              <span>02</span><h3>The Walt Disney Company, Radio Disney</h3><p>{t.timelineRoles[1]}</p>
            </article>
            <article>
              <span>03</span><h3>Radio Nacional</h3><p>{t.timelineRoles[2]}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="clients" id="clients">
        <header className="clientsHeader">
          <p>03. {t.clients}</p>
          <h2>{t.clientsIntro}</h2>
        </header>
        <div className="clientGrid">
          {clients.map((client, index) => (
            <a
              className="clientCard"
              href={client.url}
              key={client.name}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.visit}: ${client.name}`}
            >
              <span className="clientIndex">0{index + 1}</span>
              <div className={`clientLogo ${client.logoClass || ''}`}>
                <img
                  src={client.logo}
                  alt={lang === 'en' ? `${client.name} logo` : `Logo de ${client.name}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3>{client.name}</h3>
              <p>{client[lang]}</p>
              <span className="clientVisit">{t.visit}<Arrow /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="skills" id="skills">
        <header className="sectionTitle skillsTitle">
          <p>04. {t.skills}</p>
          <h2>{t.skillsTitle[0]}<br /><em>{t.skillsTitle[1]}</em></h2>
        </header>
        <div className="skillGrid">
          {skills.map(([en, es, pt], index) => (
            <article key={en}>
              <span>0{index + 1}</span>
              <h3>{lang === 'es' ? es : lang === 'pt' ? pt : en}</h3>
              <i>↗</i>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <p>{t.footerLine}</p>
        <h2>{t.connect}</h2>
        <a className="contactButton" href="https://www.linkedin.com/in/rociomouro/" target="_blank" rel="noreferrer">
          {t.talk}<span>↗</span>
        </a>
        <div className="footerBottom"><span>© Rocío Mouro</span><a href="#top">{t.backToTop} ↑</a></div>
      </footer>
    </main>
  )
}
