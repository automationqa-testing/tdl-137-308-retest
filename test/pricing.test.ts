import { describe, expect, it } from 'vitest'
import { discountRate, orderTotal, shipping, subtotal } from '../src/pricing'

describe('pricing', () => {
  it('adds up lines', () => {
    expect(subtotal([{ sku: 'a', unitPrice: 2.5, quantity: 4 }, { sku: 'b', unitPrice: 1.1, quantity: 3 }])).toBe(13.3)
  })

  it('rejects a bad line', () => {
    expect(() => subtotal([{ sku: 'x', unitPrice: 1, quantity: 0 }])).toThrow('invalid line x')
  })

  it('gives tier discounts', () => {
    expect(discountRate('gold', 600)).toBe(0.15)
    expect(discountRate('gold', 100)).toBe(0.1)
    expect(discountRate('silver', 600)).toBe(0.08)
    expect(discountRate('silver', 100)).toBe(0.05)
    expect(discountRate('basic', 1200)).toBe(0.03)
    expect(discountRate('basic', 50)).toBe(0)
  })

  it('charges shipping by weight band', () => {
    expect(shipping(250, 3, false)).toBe(0)
    expect(shipping(50, 0.5, false)).toBe(4.5)
    expect(shipping(50, 3, false)).toBe(9)
    expect(shipping(50, 10, true)).toBe(36)
    expect(shipping(50, 22, false)).toBe(19.5)
  })

  it('computes the order total', () => {
    expect(orderTotal([{ sku: 'a', unitPrice: 100, quantity: 1 }], 'silver', 2)).toBe(123)
  })
})
