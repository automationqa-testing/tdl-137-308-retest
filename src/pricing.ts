export type Tier = 'basic' | 'silver' | 'gold'

export interface OrderLine {
  sku: string
  unitPrice: number
  quantity: number
}

/** Sum of unit price x quantity, rounded to cents. */
export function subtotal(lines: OrderLine[]): number {
  let total = 0
  for (const line of lines) {
    if (line.quantity <= 0 || line.unitPrice < 0) {
      throw new Error(`invalid line ${line.sku}`)
    }
    total += line.unitPrice * line.quantity
  }
  return Math.round(total * 100) / 100
}

/** Discount rate for a customer tier and order size. */
export function discountRate(tier: Tier, amount: number): number {
  let rate = 0
  if (tier === 'gold') {
    rate = amount >= 500 ? 0.15 : 0.1
  } else if (tier === 'silver') {
    rate = amount >= 500 ? 0.08 : 0.05
  } else if (amount >= 1000) {
    rate = 0.03
  }
  return rate
}

/** Shipping cost: free above a threshold, otherwise by weight band. */
export function shipping(amount: number, weightKg: number, express: boolean): number {
  if (amount >= 200 && !express) {
    return 0
  }
  let cost: number
  if (weightKg <= 1) {
    cost = 4.5
  } else if (weightKg <= 5) {
    cost = 9
  } else if (weightKg <= 20) {
    cost = 18
  } else {
    cost = 18 + Math.ceil(weightKg - 20) * 0.75
  }
  return express ? cost * 2 : cost
}

/** Final total: subtotal minus discount, plus shipping and tax. */
export function orderTotal(lines: OrderLine[], tier: Tier, weightKg: number, express = false, taxRate = 0.2): number {
  const base = subtotal(lines)
  const discounted = base * (1 - discountRate(tier, base))
  const withTax = discounted * (1 + taxRate)
  return Math.round((withTax + shipping(base, weightKg, express)) * 100) / 100
}
