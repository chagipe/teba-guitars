import FlexCarousel from './FlexCarousel'
import worksData from '../data/works.json'

const projects = worksData.projects

export default function WorksGallery() {
  return (
    <section className="portfolio inset" id="trabajos" aria-labelledby="works-title">
      <div className="portfolio-heading">
        <div>
          <p className="eyebrow">Una mirada al taller</p>
          <h2 id="works-title">Trabajos realizados</h2>
        </div>
        <p className="portfolio-intro">
          Cada instrumento tiene su propio espacio. Explora las fotos de cada modelo por separado.
        </p>
      </div>

      <div className="portfolio-models">
        {projects.map(({ id, title, status, summary, works }, index) => {
          const items = works.map((work) => ({
            src: work.image,
            alt: `${work.title}. ${work.description}`,
            title: work.title,
            subtitle: work.category,
          }))

          return (
            <div className="portfolio-model" key={id} aria-labelledby={`model-title-${index}`}>
              <div className="portfolio-model-heading">
                <div>
                  <p className="eyebrow">{status}</p>
                  <h3 id={`model-title-${index}`}>{title}</h3>
                </div>
                <span>{String(works.length).padStart(2, '0')} fotos</span>
              </div>
              <p className="portfolio-summary">{summary}</p>
              <div className="portfolio-carousel">
                <FlexCarousel
                  items={items}
                  preset="liquid"
                  intro="rise"
                  cardHeight={0.68}
                  gap={18}
                  radius={4}
                  fit="portrait"
                  squeeze={0.16}
                  focusOnClick
                  captions
                  captureWheel={false}
                />
              </div>
              <p className="portfolio-hint">Arrastra, usa las flechas o haz clic en una foto para verla de cerca.</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
