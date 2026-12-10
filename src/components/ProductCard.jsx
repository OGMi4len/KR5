import { Link } from 'react-router-dom'
import { MAX_QUANTITY, rub } from '../utils/shop.js'
import Icon from './Icon.jsx'
import useReveal from '../utils/useReveal.js'

export function ProductImage({ product, lazy = true }) {
  return <div className="product-photo">
    <img src={`${import.meta.env.BASE_URL}photos/${product.image}.jpg`} alt={product.name} loading={lazy ? 'lazy' : 'eager'} />
  </div>
}

export default function ProductCard({ product, quantity, onAdd, onPurchase }) {
  const full = quantity >= MAX_QUANTITY
  const reveal = useReveal()
  return <article ref={reveal} className="product-card">
    <Link className="photo-link" to={`/catalog/${product.id}`} aria-label={`Подробнее: ${product.name}`}>
      <ProductImage product={product} />
    </Link>
    <div className="card-body">
      <div className="card-meta"><span>{product.category}</span>
        <span className={product.available ? 'stock' : 'no-stock'}>{product.available ? 'В наличии' : 'Нет в наличии'}</span>
      </div>
      <h3><Link to={`/catalog/${product.id}`}>{product.name}</Link></h3>
      <p>{product.summary}</p>
      <div className="card-bottom"><strong>{rub(product.price)}</strong>
        <Link className="details" to={`/catalog/${product.id}`}>Подробнее</Link>
        <button className="btn primary purchase" type="button" disabled={!product.available}
          aria-label={`Приобрести: ${product.name}`} onClick={() => onPurchase(product)}>Приобрести</button>
        <button className="icon-btn add" type="button" disabled={!product.available || full}
          aria-label={`В корзину: ${product.name}`} onClick={() => onAdd(product)}>
          <Icon name={full ? 'check' : 'plus'} size={20} />
        </button>
      </div>
    </div>
  </article>
}
