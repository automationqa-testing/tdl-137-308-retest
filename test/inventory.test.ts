import { describe, expect, it } from 'vitest'
import { available, reorderList, reserve, stockState, type StockItem } from '../src/inventory'

const item = (sku: string, onHand: number, reserved = 0, reorderPoint = 2): StockItem => ({ sku, onHand, reserved, reorderPoint })

describe('inventory', () => {
  it('never reports negative stock', () => {
    expect(available(item('a', 1, 3))).toBe(0)
  })

  it('classifies stock', () => {
    expect(stockState(item('a', 0))).toBe('out')
    expect(stockState(item('a', 2))).toBe('low')
    expect(stockState(item('a', 9))).toBe('ok')
  })

  it('reserves only when stock is free', () => {
    const it1 = item('a', 5)
    expect(reserve(it1, 3)).toBe(true)
    expect(it1.reserved).toBe(3)
    expect(reserve(it1, 3)).toBe(false)
    expect(it1.reserved).toBe(3)
    expect(() => reserve(it1, 0)).toThrow()
  })

  it('lists SKUs to reorder, most urgent first', () => {
    expect(reorderList([item('c', 2), item('a', 9), item('b', 0), item('d', 1)])).toEqual(['b', 'd', 'c'])
  })
})
