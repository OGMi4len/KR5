import { Link } from 'react-router-dom'
import { ProductImage } from '../components/ProductCard.jsx'
import { DataStatus, Empty } from '../components/Status.jsx'
import Icon from '../components/Icon.jsx'
import { cartSummary, MAX_QUANTITY, rub } from '../utils/shop.js'

export default function CartPage({ request, cart, onQuantity, onCheckout }) {
  const { items, total, canCheckout } = cartSummary(request.data ?? [], cart)
  const missing = Object.keys(cart).filter(id => !items.some(item => item.id === id))

  return <section className="shell page">
    <h1>Корзина</h1>
    {!Object.keys(cart).length ? <Empty title="Корзина пока пуста">Добавь мяч, обувь или форму из каталога.</Empty> : <>
      <DataStatus request={request} />
      {request.data && <div className="split">
        <div className="basket-list">
          {items.map(item => <article className="basket-item" key={item.id}>
            <ProductImage product={item} />
            <div className="basket-product">
              <h2><Link to={`/catalog/${item.id}`}>{item.name}</Link></h2>
              <p>{item.available ? `${rub(item.price)} за шт.` : 'Нет в наличии'}</p>
              <button type="button" className="text-button" onClick={() => onQuantity(item.id, 0)}>Удалить<span className="sr-only"> {item.name}</span></button>
            </div>
            <div className="basket-right">
              <strong>{rub(item.price * item.quantity)}</strong>
              <div className="stepper">
                <button className="icon-btn" type="button" aria-label={`Уменьшить количество: ${item.name}`}
                  disabled={item.quantity === 1} onClick={() => onQuantity(item.id, item.quantity - 1)}><Icon name="minus" size={16} /></button>
                <span aria-label="Количество">{item.quantity}</span>
                <button className="icon-btn" type="button" aria-label={`Увеличить количество: ${item.name}`}
                  disabled={!item.available || item.quantity === MAX_QUANTITY} onClick={() => onQuantity(item.id, item.quantity + 1)}><Icon name="plus" size={16} /></button>
              </div>
            </div>
          </article>)}
          {missing.map(id => <div className="missing" key={id}><p>Товар №{id} снят с продажи.</p>
            <button type="button" className="text-button" onClick={() => onQuantity(id, 0)}>Удалить</button>
          </div>)}
        </div>
        <aside className="summary">
          <h2>Твой заказ</h2><div className="sum"><span>Итого</span><strong>{rub(total)}</strong></div>
          {canCheckout ? <button className="btn primary" type="button" onClick={onCheckout}>Оформить заказ</button> :
            <p>Удали недоступные товары, чтобы продолжить.</p>}
        </aside>
      </div>}
    </>}
  </section>
}
