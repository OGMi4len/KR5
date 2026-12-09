import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList.jsx'
import { DataStatus } from '../components/Status.jsx'
import Icon from '../components/Icon.jsx'

const categories = [
  ['Мячи', 'Для зала и открытых площадок', 'court', 'sand'],
  ['Обувь', 'Для резких остановок и смены направления', 'zone', 'sage'],
  ['Форма и аксессуары', 'Для тренировки и дороги на игру', 'jersey', 'cream'],
]

export default function HomePage({ request, cart, onAdd }) {
  return <>
    <section className="hero shell">
      <div className="hero-copy">
        <p className="eyebrow"><Icon name="court" size={21} /> Баскетбольный магазин</p>
        <h1>Время<br /><em>на площадку.</em></h1>
        <p className="hero-description">Мячи, кроссовки и форма для игры в зале и на улице.</p>
        <Link className="btn accent" to="/catalog">Смотреть каталог</Link>
      </div>
      <div className="hero-photo"><img src="/photos/hero.jpg" alt="Баскетбольный мяч на зелёной площадке" fetchPriority="high" /></div>
    </section>
    <section className="shell home-section">
      <div className="section-title"><h2>Экипировка</h2><Link to="/catalog">Весь каталог</Link></div>
      <div className="category-grid">{categories.map(([name, text, image, tone]) =>
        <Link key={name} to={{ pathname: '/catalog', search: new URLSearchParams({ category: name }).toString() }}
          className={`category-card ${tone}`}>
          <div><h3>{name}</h3><p>{text}</p></div><img src={`/photos/${image}.jpg`} alt="" loading="lazy" />
        </Link>)}</div>
    </section>
    <section className="shell home-section">
      <div className="section-title"><h2>Для следующей игры</h2></div>
      <DataStatus request={request} />
      {request.data && <ProductList products={request.data.filter(item => item.available).slice(0, 3)} cart={cart} onAdd={onAdd} />}
    </section>
  </>
}
