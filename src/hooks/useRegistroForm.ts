import { useRef, useState } from 'react'
import type { Role, User } from '../types/user.contract'
import { emailSchema } from '../types/user.contract'

export interface RegistroFormFieldErrors {
  name?: string
  email?: string
  password?: string
}

export interface RegistroSubmitResult {
  ok: boolean
  user?: User
  homePath?: string
}

const ROLE_HOME: Record<Role, string> = {
  productor: '/panel',
  comprador: '/catalogo',
}

export function useRegistroForm() {
  const [role, setRoleState] = useState<Role>('productor')
  const [name, setNameState] = useState('')
  const [phone, setPhoneState] = useState('')
  const [email, setEmailState] = useState('')
  const [password, setPasswordState] = useState('')
  const [errors, setErrors] = useState<RegistroFormFieldErrors>({})

  const roleRef = useRef<Role>('productor')
  const nameRef = useRef(name)
  const emailRef = useRef(email)
  const passwordRef = useRef(password)

  const setRole = (value: Role) => {
    roleRef.current = value
    setRoleState(value)
  }
  const setName = (value: string) => {
    nameRef.current = value
    setNameState(value)
  }
  const setPhone = (value: string) => {
    setPhoneState(value)
  }
  const setEmail = (value: string) => {
    emailRef.current = value
    setEmailState(value)
  }
  const setPassword = (value: string) => {
    passwordRef.current = value
    setPasswordState(value)
  }

  function submit(): RegistroSubmitResult {
    const next: RegistroFormFieldErrors = {}
    if (!nameRef.current.trim()) next.name = 'El nombre es obligatorio'
    if (!emailRef.current.trim()) next.email = 'El correo es obligatorio'
    else if (!emailSchema.safeParse(emailRef.current.trim()).success) {
      next.email = 'Ingresa un correo válido'
    }
    if (passwordRef.current.length < 8) next.password = 'Mínimo 8 caracteres'
    setErrors(next)
    if (Object.keys(next).length > 0) return { ok: false }
    return {
      ok: true,
      user: { name: nameRef.current.trim(), email: emailRef.current.trim(), role: roleRef.current },
      homePath: ROLE_HOME[roleRef.current],
    }
  }

  return {
    role,
    setRole,
    name,
    setName,
    phone,
    setPhone,
    email,
    setEmail,
    password,
    setPassword,
    errors,
    submit,
  }
}
