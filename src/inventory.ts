export interface StockItem {
  sku: string
  onHand: number
  reserved: number
  reorderPoint: number
}

export type StockState = 'out' | 'low' | 'ok'

/** Units that can still be sold. */
export function available(item: StockItem): number {
  return Math.max(0, item.onHand - item.reserved)
}

/** Stock state used by the shop front. */
export function stockState(item: StockItem): StockState {
  const free = available(item)
  if (free === 0) {
    return 'out'
  }
  if (free <= item.reorderPoint) {
    return 'low'
  }
  return 'ok'
}

/** Reserve units; returns false and changes nothing when not enough stock. */
export function reserve(item: StockItem, units: number): boolean {
  if (units <= 0 || !Number.isInteger(units)) {
    throw new Error('units must be a positive integer')
  }
  if (available(item) < units) {
    return false
  }
  item.reserved += units
  return true
}

/** SKUs to reorder, most urgent (fewest free units) first. */
export function reorderList(items: StockItem[]): string[] {
  return items
    .filter((item) => stockState(item) !== 'ok')
    .sort((a, b) => available(a) - available(b) || a.sku.localeCompare(b.sku))
    .map((item) => item.sku)
}
