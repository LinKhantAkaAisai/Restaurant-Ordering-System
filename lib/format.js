export const money = (cents) => `$${(cents / 100).toFixed(2)}`
export const STATUS_FLOW = ['pending', 'cooking', 'served']
export const STATUS_LABEL = { pending: 'Pending', cooking: 'Cooking', served: 'Served' }
export function timeAgo(date) {
  const mins = Math.floor((Date.now() - new Date(date)) / 60000)
  return mins < 1 ? 'just now' : `${mins} min ago`
}