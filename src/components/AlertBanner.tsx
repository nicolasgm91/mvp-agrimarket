import type { AlertKind } from '../types'
import './AlertBanner.css'

export function AlertBanner({
  kind = 'info',
  message,
  onClose,
}: {
  kind?: AlertKind
  message: string
  onClose?: () => void
}) {
  return (
    <div className={`alert-banner alert-banner--${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      <p className="alert-banner__message">{message}</p>
      {onClose ? (
        <button type="button" className="alert-banner__close" aria-label="Cerrar aviso" onClick={onClose}>
          ×
        </button>
      ) : null}
    </div>
  )
}
