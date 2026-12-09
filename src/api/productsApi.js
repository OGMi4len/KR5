const productsUrl = `${import.meta.env?.BASE_URL ?? '/'}products.json`

export async function getProducts(signal) {
  const response = await fetch(productsUrl, { signal })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const products = await response.json()
  if (!Array.isArray(products) || products.some(product =>
    !product || typeof product.id !== 'string' || typeof product.name !== 'string' ||
    typeof product.category !== 'string' || !Number.isFinite(product.price) ||
    product.price < 0 || typeof product.available !== 'boolean'
  )) {
    throw new Error('Неожиданный формат каталога')
  }
  return products
}

export async function getProductById(productId, signal) {
  const products = await getProducts(signal)
  return products.find(product => product.id === String(productId)) ?? null
}
