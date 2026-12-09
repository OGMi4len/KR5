import { Link } from 'react-router-dom'
import { Brand } from './Header.jsx'

export default function Footer({ onInquiry }) {
  return <footer className="site-footer" id="contacts">
    <div className="shell footer-inner">
      <div className="footer-top-row">
        <button className="btn secondary to-top" type="button" onClick={() => {
          document.querySelector('.site-header .brand')?.focus({ preventScroll: true })
          window.scrollTo({ top: 0, behavior: 'instant' })
        }}><img src="/ball.svg" alt="" width="24" height="24" /> Наверх</button>
      </div>
      <div className="footer-columns">
        <div><Brand /><p>Баскетбольная экипировка для игр в зале и на улице.</p></div>
        <nav aria-label="Разделы в подвале">
          <h2>Разделы</h2>
          <ul><li><Link to="/">Главная</Link></li><li><Link to="/catalog">Каталог</Link></li>
            <li><Link to="/#about">О магазине</Link></li><li><Link to="/#guide">Как выбрать</Link></li>
            <li><Link to="/cart">Корзина</Link></li></ul>
        </nav>
        <div><h2>Связь с магазином</h2>
          <p>Вопросы о наличии, размерах и комплектации можно оставить в форме.</p>
          <button type="button" className="btn primary" onClick={onInquiry}>Оставить заявку</button>
        </div>
      </div>
      <p className="footer-line">© 2026 Паркет · Учебный проект по фронтенд-разработке</p>
    </div>
  </footer>
}
