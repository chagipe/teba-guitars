import { TicketCheck } from 'lucide-react'
import TearTicket from './TearTicket'
import { COUPON_CODE, isCouponExpired } from '../utils/coupon'

export default function CouponSection({ claimed, onClaim }) {
  const expired = isCouponExpired()
  return (
    <section id="cupon" className="coupon-section inset" aria-labelledby="coupon-title">
      <div className="coupon-copy">
        <p className="eyebrow">Un beneficio del taller</p>
        <h2 id="coupon-title">Un pequeño impulso para tu próximo proyecto.</h2>
        <p>5% de descuento para nuevos usuarios. Válido hasta terminar el 2026.</p>
        <div className={`coupon-status${claimed ? ' is-claimed' : ''}`} role="status">
          <TicketCheck size={17} aria-hidden />
          {expired ? 'La promoción terminó el 31 de diciembre de 2026.' : claimed ? 'Cupón reclamado y listo para tu cotización.' : 'Desprende el talón para reclamarlo.'}
        </div>
        <span className="coupon-expiry">{expired ? 'PROMOCIÓN FINALIZADA' : 'Válido hasta el 31 de diciembre de 2026'}</span>
      </div>

      <div className="coupon-ticket-wrap">
        <TearTicket
          image="/works/ibanez-vista-completa.png"
          imageAlt="Guitarra eléctrica terminada en el taller Teba Guitars"
          scrim
          imageRadius={9}
          stub={(
            <div className="coupon-stub-content">
              <span>5% DE DESCUENTO</span>
              <strong>{COUPON_CODE}</strong>
              <small>Nuevos usuarios</small>
            </div>
          )}
          orientation="horizontal"
          onTear={onClaim}
          defaultTorn={claimed}
          disabled={expired || claimed}
          width={560}
          height={290}
          stubSize={178}
          radius={16}
          holes={12}
          holeSize={6}
          notch={3}
          roughness={0}
          tearAngle={30}
          stretch={30}
          resistance={0.45}
          rotate={0}
          tilt
          tiltMax={5}
          tiltReach={260}
          parallax={6}
          perspective={1000}
          background="#20211e"
          color="#f5f4ef"
          border
          borderWidth={1}
          recenter
          ariaLabel="Desprende para reclamar el cupón de descuento"
          className="coupon-ticket"
        >
          <div className="coupon-ticket-copy">
            <span>TEBA GUITARS <i>·</i> CUPÓN 2026</span>
            <h3>Un mejor sonido<br />empieza aquí.</h3>
            <p>Un 5% de descuento de bienvenida para tu primer trabajo con el taller.</p>
            <small>{claimed ? 'CUPÓN RECLAMADO' : 'DESPRENDE EL TALÓN PARA RECLAMAR'}</small>
          </div>
        </TearTicket>
      </div>
    </section>
  )
}
