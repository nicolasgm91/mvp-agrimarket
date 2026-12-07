import { useRef, useState } from 'react'
import type { Role, User } from '../types/user.contract'
import { emailSchema } from '../types/user.contract'

export interface LoginFormFieldErrors {
  email?: string
  password?: string
}

export interface LoginSubmitResult {
  ok: boolean
  user?: User
}

/** Usuarios de demostración: jose@finca.com entra como productor, cualquier otro como comprador. */
export function resolveDemoUser(email: string): User {
  if (email.trim().toLowerCase().startsWith('jose')) {
    return { name: 'José Pilar', email: email.trim(), role: 'productor' as Role }
  }
  return { name: 'Laura Martínez', email: email.trim(), role: 'comprador' as Role }
}

export function useLoginForm() {
  const [email, setEmailState] = useState('')
  const [password, setPasswordState] = useState('')
  const [errors, setErrors] = useState<LoginFormFieldErrors>({})
  const emailRef = useRef(email)
  const passwordRef = useRef(password)

  /** Keeps a mirror ref so submit always validates the latest typed values. */
  const setEmail = (value: string) => {
    emailRef.current = value
    setEmailState(value)
  }
  const setPassword = (value: string) => {
    passwordRef.current = value
    setPasswordState(value)
  }

  function submit(): LoginSubmitResult {
    const currentEmail = emailRef.current
    const currentPassword = passwordRef.current
    const next: LoginFormFieldErrors = {}
    if (!currentEmail.trim()) next.email = 'El correo es obligatorio'
    else if (!emailSchema.safeParse(currentEmail.trim()).success) {
      next.email = 'Ingresa un correo válido'
    }
    if (currentPassword.trim().length < 8) {
      next.password = 'La contraseña debe tener al menos 8 caracteres'
    }
    setErrors(next)
    if (Object.keys(next).length > 0) return { ok: false }
    return { ok: true, user: resolveDemoUser(currentEmail) }
  }

  return { email, setEmail, password, setPassword, errors, submit }
}
