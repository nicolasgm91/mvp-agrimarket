import { useRef, useState } from 'react'
import type { Harvest } from '../types/harvest.contract'
import { createHarvest } from '../services/harvest.service'
import { useHarvests } from './useHarvests'

export interface NewHarvestFieldErrors {
  quantity?: string
  price?: string
}

const CHOICES = ['Tomate chonto', 'Papa', 'Lechuga', 'Zanahoria', 'Cebolla', 'Otra'] as const

/** Wizard de publicación en tres pasos (RNF-02: una decisión por pantalla). */
export function useNewHarvest() {
  const { publish } = useHarvests()
  const [step, setStep] = useState(0)
  const [choice, setChoice] = useState('')
  const [quantity, setQuantityState] = useState('')
  const [price, setPriceState] = useState('')
  const [errors, setErrors] = useState<NewHarvestFieldErrors>({})
  const [published, setPublished] = useState(false)
  const choiceRef = useRef('')
  const quantityRef = useRef('')
  const priceRef = useRef('')

  const choose = (name: string) => {
    choiceRef.current = name
    setChoice(name)
    setStep(1)
  }

  const setQuantity = (value: string) => {
    quantityRef.current = value
    setQuantityState(value)
  }

  const setPrice = (value: string) => {
    priceRef.current = value
    setPriceState(value)
  }

  const parsedQuantity = Number.parseInt(quantity, 10)
  const parsedPrice = Number.parseInt(price, 10)
  const preview =
    Number.isFinite(parsedQuantity) && Number.isFinite(parsedPrice) && parsedQuantity > 0 && parsedPrice > 0
      ? `${quantity} lb × $${parsedPrice.toLocaleString('es-CO')} = $${(parsedQuantity * parsedPrice).toLocaleString('es-CO')}`
      : ''

  const continueStep = () => {
    const next: NewHarvestFieldErrors = {}
    if (!Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
      next.quantity = 'Di cuántas libras tienes'
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      next.price = 'Ponle precio por libra'
    }
    setErrors(next)
    if (Object.keys(next).length === 0) setStep(2)
  }

  const back = () => {
    if (step > 0) setStep(step - 1)
  }

  const publishHarvest = () => {
    publish({ name: choiceRef.current, quantity: Number.parseInt(quantityRef.current, 10), price: Number.parseInt(priceRef.current, 10) })
    setPublished(true)
  }

  const reset = () => {
    setStep(0)
    setChoice('')
    setQuantity('')
    setPrice('')
    setErrors({})
    setPublished(false)
  }

  return {
    step,
    choice,
    choices: CHOICES,
    choose,
    quantity,
    setQuantity,
    price,
    setPrice,
    preview,
    errors,
    continue: continueStep,
    back,
    publish: publishHarvest,
    published,
    reset,
    getHarvest: (): Harvest | null =>
      published ? createHarvest({ name: choice, quantity: parsedQuantity, price: parsedPrice }) : null,
  }
}
