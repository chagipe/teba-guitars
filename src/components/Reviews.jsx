import { ArrowUpRight, Star } from 'lucide-react'
import PeekRating from './PeekRating'

const googleReviewUrl = 'https://search.google.com/local/writereview?placeid=ChIJVTFM0wzRBZERGOPvSC7zb6I'

function openGoogleReview() {
  window.open(googleReviewUrl, '_blank', 'noopener,noreferrer')
}

export default function Reviews() {
  return (
    <section id="resenas" className="reviews-section inset" aria-labelledby="reviews-title">
      <div className="reviews-intro">
        <p className="eyebrow">Opiniones de clientes</p>
        <h2 id="reviews-title">Tu experiencia<br />también cuenta.</h2>
        <p>¿Pasaste por el taller? Tu opinión ayuda a otros músicos a encontrar el cuidado que su instrumento necesita.</p>
        <a className="reviews-profile-link" href={googleReviewUrl} target="_blank" rel="noopener noreferrer">
          Reseñas en Google <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>

      <div className="reviews-rate-card">
        <div className="reviews-card-mark"><Star size={19} fill="currentColor" aria-hidden /><span>TEBA GUITARS</span></div>
        <p className="eyebrow">¿Cómo fue tu experiencia?</p>
        <h3>Califica el trabajo del taller</h3>
        <p className="reviews-instruction">Elige una puntuación. Te llevaremos a Google para escribir tu reseña.</p>
        <div className="reviews-rating-control">
          <PeekRating
            defaultValue={0}
            count={5}
            shape="star"
            labels={['Mala', 'Regular', 'Buena', 'Muy buena', 'Excelente']}
            activeColor="#c9a45c"
            idleColor="#77746d"
            tipColor="#242521"
            tipTextColor="#f5f4ef"
            size={34}
            lift={7}
            magnify={1.15}
            riseDuration={320}
            popScale={1.3}
            showTip
            allowClear
            ariaLabel="Califica tu experiencia de una a cinco estrellas"
            onChange={(value) => { if (value > 0) openGoogleReview() }}
          />
        </div>
        <a className="reviews-submit" href={googleReviewUrl} target="_blank" rel="noopener noreferrer">
          Escribir una reseña en Google <ArrowUpRight size={17} aria-hidden />
        </a>
        <span className="reviews-note">Se abrirá Google en una nueva pestaña.</span>
      </div>
    </section>
  )
}
