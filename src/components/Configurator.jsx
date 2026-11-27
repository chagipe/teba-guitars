import { useCallback, useState } from 'react'
import { ArrowUpRight, RotateCcw } from 'lucide-react'
import GuitarAnatomy from './GuitarAnatomy'
import { WOODS, FINISHES, PICKUP_COLORS, FRET_TYPES, DEFAULT_CONFIG } from '../data/configurator'
import { WHATSAPP_NUMBER } from '../data/content'

const colorHex = (color) => `#${color.toString(16).padStart(6, '0')}`

export default function Configurator() {
  const [config, setConfig] = useState(DEFAULT_CONFIG)

  const updateConfig = useCallback((key, value) => {
    setConfig((current) => ({ ...current, [key]: value }))
  }, [])

  const handleSubmit = () => {
    const wood = WOODS.find((item) => item.id === config.wood)
    const finish = FINISHES.find((item) => item.id === config.finish)
    const pickup = PICKUP_COLORS.find((item) => item.id === config.pickupColor)
    const fret = FRET_TYPES.find((item) => item.id === config.fretType)
    const message = `Hola Teba Guitars, quiero consultar por una guitarra a medida:\n\nMadera: ${wood.name}\nAcabado: ${finish.name}\nPastillas: ${pickup.name}\nTrastes: ${fret.name}`

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
  }

  return (
    <section id="opciones-configurador" className="configurator-section" aria-labelledby="configurator-title">
      <div className="configurator-heading">
        <p className="eyebrow">Construcción a medida · Lima, Perú</p>
        <h2 id="configurator-title">Tu instrumento, a tu manera.</h2>
        <p>Combina materiales y acabados y mira cómo toma forma tu instrumento.</p>
      </div>

      <div className="configurator-layout">
        <GuitarAnatomy config={config} />

        <div className="configurator-controls">
          <div className="configurator-controls-heading">
            <div>
              <p className="eyebrow">Personalización</p>
              <h3>Elige los detalles</h3>
            </div>
            <button
              type="button"
              className="config-reset"
              onClick={() => setConfig(DEFAULT_CONFIG)}
              aria-label="Restablecer configuración"
              title="Restablecer"
            >
              <RotateCcw size={16} aria-hidden />
            </button>
          </div>

          <fieldset className="config-group">
            <legend>Madera del cuerpo</legend>
            <div className="config-wood-grid">
              {WOODS.map((wood) => (
                <button
                  type="button"
                  key={wood.id}
                  className={`config-wood${config.wood === wood.id ? ' is-selected' : ''}`}
                  onClick={() => updateConfig('wood', wood.id)}
                  aria-pressed={config.wood === wood.id}
                >
                  <span className="wood-swatch" style={{ backgroundColor: colorHex(wood.color) }} aria-hidden />
                  <span className="config-choice-copy">
                    <strong>{wood.name}</strong>
                    <small>{wood.description}</small>
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="config-group">
            <legend>Acabado</legend>
            <div className="config-finish-list">
              {FINISHES.map((finish) => (
                <button
                  type="button"
                  key={finish.id}
                  className={`config-finish${config.finish === finish.id ? ' is-selected' : ''}`}
                  onClick={() => updateConfig('finish', finish.id)}
                  aria-pressed={config.finish === finish.id}
                >
                  <span className={`finish-sample finish-${finish.id}`} aria-hidden />
                  <span>{finish.name}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="config-group config-group-inline">
            <legend>Color de pastillas</legend>
            <div className="config-color-list">
              {PICKUP_COLORS.map((pickup) => (
                <button
                  type="button"
                  key={pickup.id}
                  className={`config-color${config.pickupColor === pickup.id ? ' is-selected' : ''}`}
                  onClick={() => updateConfig('pickupColor', pickup.id)}
                  aria-label={pickup.name}
                  aria-pressed={config.pickupColor === pickup.id}
                  title={pickup.name}
                  style={{ '--swatch-color': colorHex(pickup.color) }}
                />
              ))}
              <span className="config-current-color">{PICKUP_COLORS.find((item) => item.id === config.pickupColor)?.name}</span>
            </div>
          </fieldset>

          <fieldset className="config-group">
            <legend>Trastes</legend>
            <div className="config-fret-list">
              {FRET_TYPES.map((fret) => (
                <button
                  type="button"
                  key={fret.id}
                  className={`config-fret${config.fretType === fret.id ? ' is-selected' : ''}`}
                  onClick={() => updateConfig('fretType', fret.id)}
                  aria-pressed={config.fretType === fret.id}
                >
                  <strong>{fret.name}</strong>
                  <small>{fret.description}</small>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="config-summary">
            <div>
              <p className="eyebrow">Tu selección</p>
              <p>
                {WOODS.find((item) => item.id === config.wood)?.name}
                <span> · </span>{FINISHES.find((item) => item.id === config.finish)?.name}
                <span> · </span>{PICKUP_COLORS.find((item) => item.id === config.pickupColor)?.name}
                <span> · </span>{FRET_TYPES.find((item) => item.id === config.fretType)?.name}
              </p>
            </div>
            <button type="button" className="config-submit" onClick={handleSubmit}>
              Consultar por WhatsApp <ArrowUpRight size={17} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
