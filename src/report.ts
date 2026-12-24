export interface Sale {
  day: string
  sku: string
  amount: number
}

/** Total amount per SKU. */
export function totalsBySku(sales: Sale[]): Map<string, number> {
  const totals = new Map<string, number>()
  for (const sale of sales) {
    totals.set(sale.sku, (totals.get(sale.sku) ?? 0) + sale.amount)
  }
  return totals
}

/** The SKU with the highest total, or undefined when there are no sales. */
export function bestSeller(sales: Sale[]): string | undefined {
  let best: string | undefined
  let bestTotal = -Infinity
  for (const [sku, total] of totalsBySku(sales)) {
    if (total > bestTotal || (total === bestTotal && best !== undefined && sku < best)) {
      best = sku
      bestTotal = total
    }
  }
  return best
}

/** One text line per day, sorted by day: "2026-01-02: 3 sales, 45.50". */
export function dailySummary(sales: Sale[]): string[] {
  const byDay = new Map<string, { count: number; amount: number }>()
  for (const sale of sales) {
    const entry = byDay.get(sale.day) ?? { count: 0, amount: 0 }
    entry.count += 1
    entry.amount += sale.amount
    byDay.set(sale.day, entry)
  }
  return [...byDay.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([day, e]) => `${day}: ${e.count} ${e.count === 1 ? 'sale' : 'sales'}, ${e.amount.toFixed(2)}`)
}
