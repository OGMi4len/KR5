import ProductCard from './ProductCard.jsx'

export default function ProductList({ products, cart, onAdd, onPurchase }) {
  return <div className="product-grid">
    {products.map(product => <ProductCard key={product.id} product={product}
      quantity={cart[product.id] ?? 0} onAdd={onAdd} onPurchase={onPurchase} />)}
  </div>
}
