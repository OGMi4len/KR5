import { useSearchParams } from 'react-router-dom'
import CatalogControls from '../components/CatalogControls.jsx'
import ProductList from '../components/ProductList.jsx'
import { DataStatus, Empty } from '../components/Status.jsx'
import { selectProducts } from '../utils/shop.js'

export default function CatalogPage({ request, cart, onAdd, onPurchase }) {
  const [params, setParams] = useSearchParams()
  const filters = { query: params.get('q') ?? '', category: params.get('category') ?? '', sort: params.get('sort') ?? '' }
  const products = request.data ?? []
  const categories = [...new Set(products.map(product => product.category))]
  if (filters.category && !categories.includes(filters.category) && request.data) categories.push(filters.category)
  const visible = selectProducts(products, filters)

  function change(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: key === 'q', preventScrollReset: true })
  }

  return <section className="shell page">
    <h1>Каталог</h1><p className="intro">Мячи, обувь и форма. Цены и наличие указаны для демонстрации.</p>
    <DataStatus request={request} />
    {request.data && <>
      <CatalogControls filters={filters} categories={categories} change={change} />
      <p className="result-count" aria-live="polite">Найдено товаров: {visible.length}</p>
      {visible.length ? <ProductList products={visible} cart={cart} onAdd={onAdd} onPurchase={onPurchase} /> :
        <Empty title={products.length ? 'Ничего не найдено' : 'Каталог пока пуст'}
          action={products.length ? <button className="btn primary" type="button" onClick={() => setParams({})}>Сбросить фильтры</button> : <button className="btn primary" type="button" onClick={request.retry}>Обновить</button>}>
          {products.length ? 'Попробуй изменить поиск или категорию.' : 'Проверь наличие товаров позже.'}
        </Empty>}
    </>}
  </section>
}
