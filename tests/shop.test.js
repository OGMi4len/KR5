import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { cartSummary, changeQuantity, readCart, selectProducts } from '../src/utils/shop.js'
import { initialFields, submitOrder, validateOrder } from '../src/utils/formValidation.js'
import { getProductById, getProducts } from '../src/api/productsApi.js'

const data = JSON.parse(await readFile(new URL('../public/products.json', import.meta.url), 'utf8'))

test('каталог сочетает поиск, категорию и сортировку без изменения исходных данных', () => {
  const criteria = { query: ' WILSON ', category: 'Мячи', sort: 'asc' }
  assert.deepEqual(selectProducts(data, criteria).map(item => item.id), ['1'])
  assert.deepEqual(selectProducts(data, { ...criteria, query: '' }).map(item => item.id), ['4', '1'])
  assert.deepEqual(selectProducts(data, { ...criteria, query: '', sort: 'desc' }).map(item => item.id), ['1', '4'])
  assert.deepEqual(selectProducts(data, { ...criteria, category: 'Обувь' }), [])
  assert.equal(selectProducts(data, { sort: 'name' })[0].name, 'Nike Dri-FIT DNA')
  assert.equal(data[0].id, '1')
})

test('корзина считает сумму, ограничивает количество и удаляет позиции', () => {
  const cart = changeQuantity({ 1: 2 }, '3', 1)
  assert.equal(cartSummary(data, cart).total, 9570)
  assert.equal(cartSummary(data, cart).canCheckout, true)
  assert.deepEqual(changeQuantity(cart, '1', 0), { 3: 1 })
  assert.equal(changeQuantity(cart, '1', 50)['1'], 9)
  assert.equal(cartSummary(data, { 5: 1 }).canCheckout, false)
  assert.equal(cartSummary(data, { 1: 2, 999: 1 }).canCheckout, false)
  assert.equal(cartSummary(data, {}).canCheckout, false)
})

test('корзина читает только допустимые записи из localStorage', () => {
  assert.deepEqual(readCart({ 1: 2, 3: -1, 4: '2', 6: 100, invalid: 1 }), { 1: 2 })
  assert.deepEqual(readCart(null), {})
  assert.deepEqual(readCart([1, 2]), {})
})

test('форма отклоняет пустые поля, ошибочные контакты и длинный комментарий', () => {
  assert.deepEqual(Object.keys(validateOrder(initialFields)), ['name', 'email', 'phone', 'topic', 'consent'])
  const valid = { name: 'Макс', email: 'player@example.com', phone: '+7 (999) 123-45-67', topic: 'Доставка', consent: true, comment: '' }
  assert.deepEqual(validateOrder(valid), {})
  const invalid = { ...valid, email: 'player@', phone: '1234567890а', comment: 'x'.repeat(501) }
  assert.deepEqual(Object.keys(validateOrder(invalid)), ['email', 'phone', 'comment'])
})

test('имитация отправки возвращает Promise', async () => {
  const pending = submitOrder()
  assert.ok(pending instanceof Promise)
  await pending
})

test('API читает JSON, передаёт сигнал и различает найденный и отсутствующий товар', async context => {
  const signal = new AbortController().signal
  context.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, '/products.json')
    assert.equal(options.signal, signal)
    return Response.json(data)
  })
  assert.deepEqual(await getProducts(signal), data)
  assert.equal((await getProductById(1, signal)).name, 'Wilson NBA Forge Plus')
  assert.equal(await getProductById('999', signal), null)
})

test('API отклоняет HTTP-ошибку и неправильный формат данных', async context => {
  const fetchMock = context.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }))
  await assert.rejects(getProducts(), /HTTP 503/)
  fetchMock.mock.mockImplementation(async () => Response.json({ items: [] }))
  await assert.rejects(getProducts(), /формат/)
})

test('у товаров уникальные идентификаторы и локальные фотографии', async () => {
  assert.equal(new Set(data.map(item => item.id)).size, data.length)
  for (const product of data) {
    await readFile(new URL(`../public/photos/${product.image}.jpg`, import.meta.url))
  }
})
