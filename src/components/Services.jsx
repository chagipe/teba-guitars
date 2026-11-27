import { SERVICES } from '../data/content'

export default function Services() {
  return (
    <section id="servicios" className="studio-services">
      <h2>Servicios del taller</h2>
      <div className="service-list">
        {SERVICES.map(({ title, text, icon: Icon }) => (
          <article key={title}>
            <Icon aria-hidden="true" size={24} strokeWidth={1.5} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
