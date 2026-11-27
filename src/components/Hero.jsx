import { ArrowUpRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="inicio" className="studio-hero">
      <div className="studio-copy">
        <p className="studio-location">Taller de luthería · Lima, Perú</p>
        <h1>El sonido empieza en la madera.</h1>
        <p className="studio-description">Calibración, reparación y construcción de guitarras a medida en el taller de Teba Guitars.</p>
        <div className="studio-actions">
          <a href="#servicios">Explorar servicios <ArrowUpRight size={18} /></a>
          <a href="#contacto">Cotizar un trabajo</a>
        </div>
      </div>
    </section>
  )
}
