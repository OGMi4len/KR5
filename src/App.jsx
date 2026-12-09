import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { getProducts } from './api/productsApi.js'
import Header, { Brand } from './components/Header.jsx'
import Icon from './components/Icon.jsx'
import CartPage from './pages/CartPage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import OrderPage from './pages/OrderPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import { useRequest, useStoredState } from './utils/hooks.js'
import { changeQuantity, readCart } from './utils/shop.js'

export default function App() {
  const [cart, setCart] = useStoredState('parket-cart-v1', {}, readCart)
  const [dark, setDark] = useStoredState('parket-dark-v1', false, value => value === true)
  const [notice, setNotice] = useState(null)
  const request = useRequest(getProducts, 'catalog')
  const { pathname, search } = useLocation()
  const main = useRef(null)
  const lastPath = useRef(pathname)
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname
      window.scrollTo(0, 0)
      main.current.focus({ preventScroll: true })
    }
    const labels = { '/': 'Баскетбольная экипировка', '/catalog': 'Каталог', '/cart': 'Корзина', '/order': 'Оформление' }
    document.title = `Паркет — ${labels[pathname] ?? (pathname.startsWith('/catalog/') ? 'Товар' : 'Страница не найдена')}`
  }, [pathname])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 4200)
    return () => clearTimeout(timer)
  }, [notice])

  function addProduct(product) {
    if (!product.available) return
    setCart(current => changeQuantity(current, product.id, (current[product.id] ?? 0) + 1))
    setNotice({ message: `${product.name} в корзине` })
  }

  const catalogProps = { request, cart, onAdd: addProduct }
  return <>
    <a className="skip" href="#main">К содержанию</a>
    <Header count={count} dark={dark} toggleTheme={() => setDark(value => !value)} />
    <main id="main" ref={main} tabIndex={-1}>
      <Routes>
        <Route path="/" element={<HomePage {...catalogProps} />} />
        <Route path="/catalog" element={<CatalogPage {...catalogProps} />} />
        <Route path="/catalog/:productId" element={<ProductPage cart={cart} onAdd={addProduct} />} />
        <Route path="/cart" element={<CartPage request={request} cart={cart}
          onQuantity={(id, quantity) => setCart(current => changeQuantity(current, id, quantity))} />} />
        <Route path="/order" element={<OrderPage key={search} request={request} cart={cart}
          onOrdered={() => { setCart({}); setNotice(null) }} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
    <footer><div className="shell footer-layout"><Brand /><p>Учебный проект · Контрольная работа №5</p>
      <Link to="/catalog">Каталог</Link></div></footer>
    <div role="status" className={notice ? 'toast visible' : 'toast'}>
      {notice && <><Icon name="check" size={18} /><span>{notice.message}</span>
        <Link to="/cart" onClick={() => setNotice(null)}>Открыть</Link>
        <button className="icon-btn" type="button" aria-label="Закрыть уведомление" onClick={() => setNotice(null)}><Icon name="close" size={16} /></button></>}
    </div>
  </>
}
