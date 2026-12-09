const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
})

export const rub = amount => currency.format(amount)
export const MAX_QUANTITY = 9

export function selectProducts(products, { query = '', category = '', sort = '' }) {
  const search = query.trim().toLocaleLowerCase('ru')
  const result = products.filter(product =>
    product.name.toLocaleLowerCase('ru').includes(search) &&
    (!category || product.category === category)
  )
  if (sort === 'asc') result.sort((a, b) => a.price - b.price)
  if (sort === 'desc') result.sort((a, b) => b.price - a.price)
  if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name, 'ru'))
  return result
}

export function changeQuantity(cart, id, quantity) {
  const next = { ...cart }
  if (quantity <= 0) delete next[id]
  else next[id] = Math.min(quantity, MAX_QUANTITY)
  return next
}

export function readCart(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  return Object.fromEntries(Object.entries(value).filter(([id, quantity]) =>
    /^\d+$/.test(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= MAX_QUANTITY
  ))
}

export function cartSummary(products, cart) {
  const items = products.filter(product => cart[product.id]).map(product => ({
    ...product, quantity: cart[product.id],
  }))
  return {
    items,
    total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    canCheckout: items.length > 0 && items.length === Object.keys(cart).length &&
      items.every(item => item.available),
  }
}
