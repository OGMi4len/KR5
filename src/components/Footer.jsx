import { Link } from 'react-router-dom'
import { Brand } from './Header.jsx'
import StoreContacts from './StoreContacts.jsx'

export default function Footer({ onInquiry, onToTop }) {
  return <footer className="site-footer">
    <div className="shell footer-inner">
      <div className="footer-columns">
        <div><Brand /><p>Баскетбольная экипировка для игр в зале и на улице.</p></div>
        <nav aria-label="Разделы в подвале">
          <h2>Разделы</h2>
          <ul><li><Link to="/">Главная</Link></li><li><Link to="/catalog">Каталог</Link></li>
            <li><Link to="/#about">О магазине</Link></li><li><Link to="/#guide">Как выбрать</Link></li>
            <li><Link to="/cart">Корзина</Link></li></ul>
        </nav>
        <section className="footer-contacts" id="contacts" tabIndex={-1} aria-labelledby="contacts-title">
          <h2 id="contacts-title">Контакты</h2>
          <StoreContacts />
          <button type="button" className="btn primary" onClick={onInquiry}>Оставить заявку</button>
        </section>
      </div>
      <div className="footer-bottom">
        <p className="footer-line">© 2026 Паркет · Учебный проект по фронтенд-разработке</p>
        <button className="btn secondary to-top" type="button" onClick={onToTop}>
          <img src={`${import.meta.env.BASE_URL}ball.svg`} alt="" width="24" height="24" /> Наверх
        </button>
      </div>
    </div>
  </footer>
}
