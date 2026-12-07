import type { ButtonProps } from '../types'
import './Button.css'

export function Button({
  variant = 'primary',
  type = 'button',
  disabled = false,
  fullWidth = false,
  onClick,
  children,
}: ButtonProps) {
  const classes = ['btn', `btn--${variant}`]
  if (fullWidth) classes.push('btn--full')
  return (
    <button
      type={type}
      className={classes.join(' ')}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
