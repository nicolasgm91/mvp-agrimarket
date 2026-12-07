import type { ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'accent'

export interface ButtonProps {
  variant?: ButtonVariant
  type?: 'button' | 'submit'
  disabled?: boolean
  fullWidth?: boolean
  onClick?: () => void
  children: ReactNode
}

export interface TextFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'password' | 'email' | 'number'
  placeholder?: string
  error?: string | null
  prefix?: string
  suffix?: string
}

export interface ProductCardProps {
  name: string
  farm: string
  price: number
  unitLabel?: string
  badge?: string | null
  stock?: number
}

export interface StatCardProps {
  label: string
  value: string
  trend?: string | null
}

export interface NavItemProps {
  label: string
  active?: boolean
  onClick?: () => void
}

export type AlertKind = 'info' | 'success' | 'warning' | 'error'
