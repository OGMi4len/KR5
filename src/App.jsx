import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { getProducts } from './api/productsApi.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import OrderDialog from './components/OrderDialog.jsx'
import Icon from './components/Icon.jsx'
import CartPage from './pages/CartPage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import ContactsPage from './pages/ContactsPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import { useRequest, useStoredState } from './utils/hooks.js'
import { prefersReducedMotion, scrollToSection } from './utils/navigation.js'
import { changeQuantity, readCart } from './utils/shop.js'

export default function App() {
  const [cart, setCart] = useStoredState('parket-cart-v2', {}, readCart)
  const [dark, setDark] = useStoredState('parket-dark-v1', false, value => value === true)
  const [notice, setNotice] = useState(null)
  const request = useRequest(getProducts, 'catalog')
  const { pathname, hash, search, key } = useLocation()
  const navigate = useNavigate()
  const [overlay, setOverlay] = useState(null)
  const directOrder = pathname === '/order'
  const params = new URLSearchParams(search)
  const productId = params.get('product')
  const order = directOrder ? {
    mode: params.get('from') === 'cart' ? 'cart' : productId ? 'product' : 'inquiry',
    productId,
  } : overlay?.locationKey === key ? overlay.order : null
  const main = useRef(null)
  const lastPath = useRef(pathname)
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname
      if (!hash) {
        window.scrollTo({ top: 0, behavior: 'instant' })
        main.current.focus({ preventScroll: true })
      }
    }
    const labels = { '/': 'Баскетбольная экипировка', '/catalog': 'Каталог', '/cart': 'Корзина', '/order': 'Оформление', '/contacts': 'Контакты' }
    document.title = `Паркет — ${labels[pathname] ?? (pathname.startsWith('/catalog/') ? 'Товар' : 'Страница не найдена')}`
  }, [pathname, hash])

  const pendingAnchorLayout = Boolean(hash && request.loading)
  useEffect(() => {
    if (hash && !pendingAnchorLayout && !directOrder) scrollToSection(hash.slice(1))
  }, [hash, key, pendingAnchorLayout, directOrder])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 4200)
    return () => clearTimeout(timer)
  }, [notice])

  function toggleTheme() {
    document.documentElement.classList.add('theme-animated')
    setDark(value => !value)
  }

  function goToTop() {
    if (hash) navigate({ pathname, search }, { replace: true })
    document.querySelector('.site-header .brand')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  }

  function addProduct(product) {
    if (!product.available) return
    setCart(current => changeQuantity(current, product.id, (current[product.id] ?? 0) + 1))
    setNotice({ message: `${product.name} в корзине` })
  }

  function openOrder(order) {
    setOverlay({ locationKey: key, order })
  }

  function closeOrder() {
    setOverlay(null)
    if (directOrder) navigate(order.mode === 'cart' ? '/cart' : '/catalog', { replace: true })
  }

  const onInquiry = () => openOrder({ mode: 'inquiry' })
  const onPurchase = (product, quantity = 1) => openOrder({ mode: 'product', productId: product.id, quantity })
  const catalogProps = { request, cart, onAdd: addProduct, onPurchase }
  return <>
    <Link className="skip" to={{ pathname, search, hash: "#main" }}>К содержанию</Link>
    <Header count={count} dark={dark} toggleTheme={toggleTheme} />
    <main id="main" ref={main} tabIndex={-1}>
      <Routes>
        <Route path="/" element={<HomePage {...catalogProps} onInquiry={onInquiry} />} />
        <Route path="/catalog" element={<CatalogPage {...catalogProps} />} />
        <Route path="/catalog/:productId" element={<ProductPage cart={cart} onAdd={addProduct} onPurchase={onPurchase} />} />
        <Route path="/cart" element={<CartPage request={request} cart={cart} onCheckout={() => openOrder({ mode: 'cart' })}
          onQuantity={(id, quantity) => setCart(current => changeQuantity(current, id, quantity))} />} />
        <Route path="/contacts" element={<ContactsPage onInquiry={onInquiry} />} />
        <Route path="/order" element={<CatalogPage {...catalogProps} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
    <Footer onInquiry={onInquiry} onToTop={goToTop} />
    {order && <OrderDialog key={key} request={request} cart={cart} order={order} onDismiss={closeOrder}
      onOrdered={() => { setCart({}); setNotice(null) }} />}
    <div role="status" className={notice ? 'toast visible' : 'toast'}>
      {notice && <><Icon name="check" size={18} /><span>{notice.message}</span>
        <Link to="/cart" onClick={() => setNotice(null)}>Открыть</Link>
        <button className="icon-btn" type="button" aria-label="Закрыть уведомление" onClick={() => setNotice(null)}><Icon name="close" size={16} /></button></>}
    </div>
  </>
}
