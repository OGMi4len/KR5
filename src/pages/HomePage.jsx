import { useState } from 'react'
import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList.jsx'
import { DataStatus } from '../components/Status.jsx'
import { rub } from '../utils/shop.js'
import useReveal from '../utils/useReveal.js'

const guides = [
  ['Мячи', 'Для паркета и улицы', 'Для открытой площадки бери мяч с износостойким резиновым покрытием. Для зала подойдёт композитная кожа.'],
  ['Обувь', 'Для быстрых остановок', 'Примеряй кроссовки в игровых носках. Пятка должна держаться плотно, а пальцам нужно немного свободного места.'],
  ['Форма и аксессуары', 'Для тренировки', 'Выбирай лёгкую форму и сумку, в которую отдельно помещается обувь.'],
]

function KitCalculator({ products, onPurchase }) {
  const available = products.filter(product => product.available)
  const [picked, setPicked] = useState('')
  const [amount, setAmount] = useState(1)
  const product = available.find(item => item.id === picked) ?? available[0]
  if (!product) return <p>Калькулятор доступен, когда в каталоге есть товары в наличии.</p>

  return <div className="kit-calculator">
    <div className="kit-fields">
      <label>Товар<select value={product.id} onChange={event => setPicked(event.target.value)}>
        {available.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select></label>
      <label>Количество<select value={amount} onChange={event => setAmount(Number(event.target.value))}>
        {[1, 2, 3, 4, 5].map(quantity => <option key={quantity} value={quantity}>{quantity}</option>)}
      </select></label>
    </div>
    <div className="kit-total"><div><p>Стоимость комплекта</p><output aria-live="polite">{rub(product.price * amount)}</output></div>
      <button className="btn primary" type="button" onClick={() => onPurchase(product, amount)}>Приобрести</button>
    </div>
  </div>
}

export default function HomePage({ request, cart, onAdd, onPurchase, onInquiry }) {
  const guideReveal = useReveal()
  const kitReveal = useReveal()
  return <>
    <section className="hero shell">
      <div className="hero-copy">
        <p className="eyebrow">Баскетбольная экипировка</p>
        <h1>Экипировка<br />для <em>баскетбола.</em></h1>
        <p className="hero-description">Мячи Wilson и Spalding, кроссовки Nike и экипировка для зала и улицы.</p>
        <div className="button-row">
          <Link className="btn primary" to="/catalog">Смотреть каталог</Link>
          <button className="btn secondary" type="button" onClick={onInquiry}>Оставить заявку</button>
        </div>
      </div>
      <div className="hero-photo">
        <img src={`${import.meta.env.BASE_URL}photos/hero.jpg`} alt="Баскетбольный мяч на площадке" fetchPriority="high" />
        <div className="portrait-note"><img src={`${import.meta.env.BASE_URL}ball.svg`} alt="" width="34" height="34" />
          <div><strong>На открытой площадке</strong><span>Фото: <a href="https://unsplash.com/photos/a-basketball-sitting-on-the-ground-in-front-of-a-basketball-hoop-LkstczTjOrE" target="_blank" rel="noreferrer">Aedrian Salazar</a></span></div>
        </div>
      </div>
    </section>
    <section id="about" className="intro-band"><div className="shell editorial-split">
      <div><p className="eyebrow">О магазине</p><h2>Соберись<br />на следующую игру.</h2></div>
      <div><p>В «Паркете» собрана экипировка для баскетбола. В карточках указаны размер, назначение, цена и наличие, чтобы было проще выбрать мяч или пару кроссовок.</p>
        <Link to="/catalog">Посмотреть экипировку</Link></div>
    </div></section>
    <section className="shell home-section">
      <div className="section-title"><h2>Экипировка</h2><Link to="/catalog">Весь каталог</Link></div>
      <DataStatus request={request} />
      {request.data && <ProductList products={request.data} cart={cart} onAdd={onAdd} onPurchase={onPurchase} />}
    </section>
    <section id="guide" className="guide-band"><div className="shell">
      <p className="eyebrow">Памятка игроку</p><h2>Как выбрать экипировку</h2>
      <div className="guide-grid" ref={guideReveal}>{guides.map(([category, title, copy]) => <article key={category}>
        <p className="eyebrow">{category}</p><h3>{title}</h3><p>{copy}</p>
        <Link to={{ pathname: '/catalog', search: new URLSearchParams({ category }).toString() }}>К товарам</Link>
      </article>)}</div>
    </div></section>
    <section className="shell home-section kit-section" ref={kitReveal}>
      <div className="editorial-split">
        <div><p className="eyebrow">Калькулятор</p><h2>Сколько стоит комплект?</h2>
          <p>Выбери товар и количество. Для команды можно сразу указать несколько штук.</p></div>
        <div>{request.data ? <KitCalculator products={request.data} onPurchase={onPurchase} /> : <DataStatus request={request} />}</div>
      </div>
    </section>
    <section className="shell home-cta">
      <div><h2>Нужна помощь с выбором?</h2><p>Укажи товар и напиши, что хочешь уточнить.</p></div>
      <button className="btn primary" type="button" onClick={onInquiry}>Оставить заявку</button>
    </section>
  </>
}
