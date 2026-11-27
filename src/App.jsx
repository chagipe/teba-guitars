import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, Plus, X } from 'lucide-react'
import { EMAIL, SERVICES } from './data/content'
import questions from './data/faq.json'
import QuoteForm from './components/QuoteForm'
import SocialLinks from './components/SocialLinks'
import WorksGallery from './components/WorksGallery'
import GooeyNav from './components/GooeyNav'
import Reviews from './components/Reviews'
import CouponSection from './components/CouponSection'
import { claimCoupon, COUPON_EVENT, COUPON_STORAGE_KEY, createQuoteWhatsAppUrl, isCouponClaimed } from './utils/coupon'
import './atelier.css'

const Configurator = lazy(() => import('./components/Configurator'))
const categories = [
  { name: 'Guitarras a medida', image: 'acoustic', label: 'Diseño y construcción', detail: 'Un instrumento pensado desde cero para tu forma de tocar, con selección cuidadosa de maderas, componentes y acabado.', points: ['Especificaciones a tu gusto', 'Maderas y acabados seleccionados', 'Acompañamiento durante el proceso'], link: '#configurador', action: 'Explorar el configurador' },
  { name: 'Calibración y reparación', image: 'workshop', label: 'Ajuste y puesta a punto', detail: 'Recuperamos la comodidad y respuesta de tu instrumento con un diagnóstico claro y un trabajo preciso.', points: ['Ajuste de acción y curvatura', 'Nivelado y pulido de trastes', 'Revisión de puente y afinación'], link: '#servicios', action: 'Ver servicios' },
  { name: 'Accesorios y electrónica', image: 'accessories', label: 'Componentes e instalación', detail: 'Mejoras funcionales instaladas y revisadas en el taller para que cada componente trabaje como debe.', points: ['Cambio e instalación de pastillas', 'Revisión de controles y conectores', 'Asesoría para elegir componentes'], link: '#contacto', action: 'Consultar al taller' },
]
const navigation = [['Categorías', '#categorias'], ['Trabajos', '#trabajos'], ['Servicios', '#servicios'], ['Reseñas', '#resenas'], ['Cupón', '#cupon'], ['Configurador', '#configurador']]
const gooeyItems = navigation.map(([label, href]) => ({ label, href }))

export default function App() {
  const [menu, setMenu] = useState(false)
  const [selected, select] = useState(null)
  const [configuring, configure] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [activeNav, setActiveNav] = useState(0)
  const [couponClaimed, setCouponClaimed] = useState(isCouponClaimed)
  const heroVideo = useRef(null)
  useEffect(() => {
    const syncClaim = () => setCouponClaimed(isCouponClaimed())
    const onStorage = event => {
      if (event.key === COUPON_STORAGE_KEY || event.key === null) syncClaim()
    }
    window.addEventListener(COUPON_EVENT, syncClaim)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(COUPON_EVENT, syncClaim)
      window.removeEventListener('storage', onStorage)
    }
  }, [])
  useEffect(() => {
    const video = heroVideo.current
    if (!video) return undefined
    let disposed = false
    const playAudibly = () => {
      video.volume = 0.05
      video.muted = false
      video.play().then(() => {
        if (!disposed) setSoundEnabled(true)
      }).catch(() => {
        video.muted = true
        if (!disposed) setSoundEnabled(false)
      })
    }
    const onFirstInteraction = () => {
      playAudibly()
      window.removeEventListener('pointerdown', onFirstInteraction)
      window.removeEventListener('keydown', onFirstInteraction)
    }
    video.volume = 0.05
    video.muted = false
    playAudibly()
    window.addEventListener('pointerdown', onFirstInteraction, { once: true })
    window.addEventListener('keydown', onFirstInteraction, { once: true })
    return () => {
      disposed = true
      window.removeEventListener('pointerdown', onFirstInteraction)
      window.removeEventListener('keydown', onFirstInteraction)
    }
  }, [])
  return (
    <div className="atelier">
      <header className="mast">
        <a className="wordmark" href="#inicio" aria-label="Teba Guitars, inicio"><img className="brand-logo" src="/brand/teba-guitars-logo.png" alt="Teba Guitars" /></a>
        <div className="mast-gooey"><GooeyNav items={gooeyItems} initialActiveIndex={0} activeIndex={activeNav} onChange={setActiveNav} theme="dark" size="md" frame particleCount={15} spread={56} animationTime={600} timeVariance={300} gooeyness={0.5} wobble={0.5} hoverEffect /></div>
        <nav aria-label="Navegación móvil" className={menu ? 'mast-nav opened' : 'mast-nav'}>{navigation.map(([name, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{name}</a>)}</nav>
        <a className="mast-contact" href="#contacto" onClick={() => setMenu(false)}>Cotizar <ArrowUpRight size={15}/></a>
        <button className="menu-switch" aria-expanded={menu} aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
      </header>
      <main>
        <section id="inicio" className="cover">
          <video ref={heroVideo} className="cover-video" autoPlay muted={!soundEnabled} loop playsInline preload="metadata" poster="/instruments/electric.jpg" aria-hidden="true">
            <source src="/videos/thunderstruck-background.mp4" type="video/mp4" />
          </video>
          <img src="/instruments/electric.jpg" alt="" fetchPriority="high"/>
          <div className="cover-copy">
            <p className="eyebrow">Luthería independiente · Lima, Perú</p>
            <h1>Guitarras<br/><em>a medida.</em></h1>
            <a href="#categorias" className="light-link">Explorar el taller <ArrowDown size={17}/></a>
          </div>
        </section>
        <section id="categorias" aria-label="Categorías del taller" className="bands">
          {categories.map((item,i) => <div key={item.image} className={'band' + (selected === i ? ' selected' : '')}>
            <button type="button" aria-expanded={selected === i} aria-controls={'detalle-'+i} onClick={() => select(selected === i ? null : i)}>
              <img src={'/instruments/'+item.image+'.jpg'} alt=""/>
              <span>{item.name}</span><Plus className="band-plus" size={22}/>
            </button>
            <div className="band-detail" id={'detalle-'+i} hidden={selected !== i}>
              <div className="band-detail-copy"><p className="eyebrow">{String(i + 1).padStart(2, '0')} / {item.label}</p><p className="band-detail-description">{item.detail}</p><a href={item.link}>{item.action} <ArrowRight size={16}/></a></div>
              <div className="band-detail-includes"><span className="eyebrow">En el taller</span><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></div>
            </div>
          </div>)}
        </section>
        <WorksGallery />
        <section className="work-section inset" id="servicios">
          <div className="section-heading"><p className="eyebrow">Luthería y mantenimiento</p><h2>Servicios del taller</h2></div>
          <div className="work-grid">{SERVICES.map(({title,text}) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>
        <Reviews />
        <section id="configurador" className="custom-panel">
          <img loading="lazy" src="/instruments/acoustic.jpg" alt="Detalle de la madera y las cuerdas de una guitarra acústica"/>
          <div><p className="eyebrow">Construcción a medida</p><h2>Diseña tu guitarra.</h2><p>Explora maderas, acabados y pastillas en el configurador 3D.</p><button className="light-link" aria-expanded={configuring} onClick={() => configure(!configuring)}>{configuring ? 'Cerrar configurador' : 'Abrir configurador'} <ArrowRight size={17}/></button></div>
        </section>
        {configuring && <Suspense fallback={<p role="status">Cargando configurador…</p>}><Configurator/></Suspense>}
        <section className="questions inset">
          <div className="questions-intro"><p className="eyebrow">Antes de traer tu instrumento</p><h2>Preguntas frecuentes</h2><p className="questions-lead">Información útil sobre ajustes, cuidado y trabajos del taller.</p><a href={createQuoteWhatsAppUrl('Hola Teba Guitars, tengo una consulta sobre un instrumento.', couponClaimed)}>¿Tienes otra consulta? <ArrowUpRight size={16}/></a></div>
          <div className="questions-list">{questions.faqs.map((q, index) => <details className="question-item" key={q.question}><summary><span className="question-number">{String(index + 1).padStart(2, '0')}</span><span className="question-title">{q.question}</span><span className="question-toggle" aria-hidden="true"/></summary><div className="question-answer"><p>{q.answer}</p></div></details>)}</div>
        </section>
        <section id="contacto" className="contact-area inset"><div><p className="eyebrow">Lima, Perú · Previa cita</p><h2>Cuéntanos de tu guitarra.</h2><a href={createQuoteWhatsAppUrl('Hola Teba Guitars, quiero cotizar un trabajo para mi instrumento.', couponClaimed)}>Escribir por WhatsApp <ArrowUpRight size={17}/></a><a href={'mailto:'+EMAIL}>{EMAIL}</a></div><QuoteForm/></section>
        <CouponSection claimed={couponClaimed} onClaim={() => { claimCoupon(); setCouponClaimed(true) }} />
      </main>
      <footer className="endbar"><a className="wordmark" href="#inicio" aria-label="Teba Guitars, inicio"><img className="brand-logo" src="/brand/teba-guitars-logo.png" alt="Teba Guitars" /></a><SocialLinks/></footer>
    </div>
  )
}
