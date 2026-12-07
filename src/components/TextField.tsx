import { useId } from 'react'
import type { TextFieldProps } from '../types'
import './TextField.css'

export function TextField({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  error = null,
  prefix,
  suffix,
}: TextFieldProps) {
  const inputId = useId()
  const errorId = `${inputId}-error`
  const classes = ['field']
  if (error) classes.push('field--error')

  return (
    <div className={classes.join(' ')}>
      <label className="field__label" htmlFor={inputId}>
        {label}
      </label>
      <div className="field__control">
        {prefix ? <span className="field__affix">{prefix}</span> : null}
        <input
          id={inputId}
          className="field__input"
          type={type}
          value={value}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
        />
        {suffix ? <span className="field__affix">{suffix}</span> : null}
      </div>
      {error ? (
        <p className="field__error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
