import { describe, expect, it } from 'vitest'
import { bestSeller, dailySummary, totalsBySku, type Sale } from '../src/report'

const sales: Sale[] = [
  { day: '2026-01-02', sku: 'b', amount: 20 },
  { day: '2026-01-01', sku: 'a', amount: 10.5 },
  { day: '2026-01-02', sku: 'a', amount: 9.5 },
  { day: '2026-01-02', sku: 'c', amount: 16 },
]

describe('report', () => {
  it('totals by SKU', () => {
    expect(totalsBySku(sales).get('a')).toBe(20)
  })

  it('finds the best seller, ties broken by SKU', () => {
    expect(bestSeller(sales)).toBe('a')
    expect(bestSeller([])).toBeUndefined()
  })

  it('summarises per day', () => {
    expect(dailySummary(sales)).toEqual(['2026-01-01: 1 sale, 10.50', '2026-01-02: 3 sales, 45.50'])
  })
})
