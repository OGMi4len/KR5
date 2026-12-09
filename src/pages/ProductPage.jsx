import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../api/productsApi.js'
import { ProductImage } from '../components/ProductCard.jsx'
import { DataStatus, Empty } from '../components/Status.jsx'
import { useRequest } from '../utils/hooks.js'
import { MAX_QUANTITY, rub } from '../utils/shop.js'

export default function ProductPage({ cart, onAdd, onPurchase }) {
  const { productId } = useParams()
  const load = useCallback(signal => getProductById(productId, signal), [productId])
  const request = useRequest(load, productId)
  const product = request.data
  return <section className="shell page">
    <Link className="back" to="/catalog">К каталогу</Link>
    <DataStatus request={request} />
    {product === null && <Empty title="Товар не найден">В каталоге нет товара с таким номером.</Empty>}
    {product && <div className="product-detail">
      <ProductImage product={product} lazy={false} />
      <div className="detail-copy">
        <p className="eyebrow">{product.category}</p><h1>{product.name}</h1>
        <p className={product.available ? 'stock' : 'no-stock'}>{product.available ? 'В наличии' : 'Нет в наличии'}</p>
        <p>{product.description}</p><p className="feature">{product.feature}</p>
        <strong className="detail-price">{rub(product.price)}</strong>
        <p className="product-source">Цена и наличие демонстрационные. <a href={product.source} target="_blank" rel="noreferrer">Карточка производителя</a>
          {product.photoSource && <> · <a href={product.photoSource} target="_blank" rel="noreferrer">Источник фото</a></>}
        </p>
        <div className="button-row">
          <button type="button" className="btn primary" disabled={!product.available}
            onClick={() => onPurchase(product)}>Приобрести</button>
          <button type="button" className="btn secondary" disabled={!product.available || cart[product.id] >= MAX_QUANTITY}
            onClick={() => onAdd(product)}>В корзину</button>
        </div>
      </div>
    </div>}
  </section>
}
