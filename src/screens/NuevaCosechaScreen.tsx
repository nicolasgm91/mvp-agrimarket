import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { TextField } from '../components/TextField'
import { useNewHarvest } from '../hooks/useNewHarvest'
import { formatCOP } from '../services/format'
import './NuevaCosechaScreen.css'

const STEPS = ['¿Qué cosechaste hoy?', '¿Cuánto tienes y a qué precio?', 'Confirmar publicación']
const OTHER = 'Otra'

export function NuevaCosechaScreen() {
  const navigate = useNavigate()
  const wizard = useNewHarvest()
  const [customName, setCustomName] = useState('')

  function cancel() {
    wizard.reset()
    navigate('/panel')
  }

  function chooseOther() {
    if (customName.trim()) {
      wizard.choose(customName.trim())
    }
  }

  if (wizard.published) {
    return (
      <div className="new-harvest">
        <article className="new-harvest__success">
          <div className="new-harvest__check" aria-hidden="true">✓</div>
          <h1 className="new-harvest__title">Tu cosecha ya está publicada</h1>
          <p className="new-harvest__subtitle">Los compradores ya pueden verla en el catálogo.</p>
          <Button onClick={() => navigate('/catalogo')}>Ver en el catálogo</Button>
          <button type="button" className="new-harvest__link" onClick={() => { wizard.reset(); navigate('/panel') }}>
            Volver al panel
          </button>
        </article>
      </div>
    )
  }

  return (
    <div className="new-harvest">
      <header className="new-harvest__topbar">
        <button type="button" className="new-harvest__cancel" onClick={cancel}>
          Cancelar
        </button>
        <span className="new-harvest__step-label">{wizard.step + 1} de 3</span>
      </header>
      <div className="new-harvest__progress" role="progressbar" aria-valuenow={(wizard.step + 1) * 33} aria-valuemin={0} aria-valuemax={100}>
        <div className="new-harvest__progress-fill" style={{ width: `${((wizard.step + 1) / 3) * 100}%` }} />
      </div>

      {wizard.step === 0 ? (
        <section className="new-harvest__step">
          <h1 className="new-harvest__title">{STEPS[0]}</h1>
          {wizard.choice === OTHER ? (
            <div className="new-harvest__other">
              <TextField
                label="Nombre de tu cosecha"
                value={customName}
                onChange={setCustomName}
                placeholder="Ej: Arveja seca"
              />
              <Button onClick={chooseOther} disabled={!customName.trim()}>
                Continuar
              </Button>
            </div>
          ) : (
            <div className="new-harvest__grid">
              {wizard.choices.map((name) => (
                <button key={name} type="button" className="new-harvest__choice" onClick={() => wizard.choose(name)}>
                  <span className="new-harvest__choice-icon" aria-hidden="true">{name.charAt(0)}</span>
                  <span className="new-harvest__choice-name">{name}</span>
                </button>
              ))}
            </div>
          )}
        </section>
      ) : null}

      {wizard.step === 1 ? (
        <section className="new-harvest__step">
          <h1 className="new-harvest__title">{STEPS[1]}</h1>
          <TextField
            label="Cantidad"
            value={wizard.quantity}
            onChange={wizard.setQuantity}
            type="number"
            suffix="lb"
            error={wizard.errors.quantity ?? null}
          />
          <TextField
            label="Precio por libra"
            value={wizard.price}
            onChange={wizard.setPrice}
            type="number"
            prefix="$"
            error={wizard.errors.price ?? null}
          />
          {wizard.preview ? <p className="new-harvest__preview">{wizard.preview}</p> : null}
          <div className="new-harvest__actions">
            <Button variant="secondary" onClick={wizard.back}>
              Volver
            </Button>
            <Button onClick={wizard.continue}>Continuar</Button>
          </div>
        </section>
      ) : null}

      {wizard.step === 2 ? (
        <section className="new-harvest__step">
          <h1 className="new-harvest__title">{STEPS[2]}</h1>
          <article className="new-harvest__summary">
            <p className="new-harvest__summary-name">{wizard.choice}</p>
            <p className="new-harvest__summary-detail">
              {wizard.quantity} lb · {formatCOP(Number(wizard.price))}/lb · Total{' '}
              {formatCOP(Number(wizard.quantity) * Number(wizard.price))}
            </p>
          </article>
          <div className="new-harvest__photo" aria-hidden="true">Agregar foto</div>
          <p className="new-harvest__location">Finca El Porvenir · Sibaté</p>
          <div className="new-harvest__actions">
            <Button variant="secondary" onClick={wizard.back}>
              Volver
            </Button>
            <Button onClick={wizard.publish}>Publicar cosecha</Button>
          </div>
        </section>
      ) : null}
    </div>
  )
}
