import { Link, NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'

export function Brand() {
  return <Link className="brand" to="/" aria-label="Паркет, главная">
    <img src="/ball.svg" alt="" width="34" height="34" /> <span>ПАРКЕТ</span>
  </Link>
}

export default function Header({ count, dark, toggleTheme }) {
  return <header className="site-header"><div className="shell header-layout">
    <Brand />
    <nav aria-label="Основная навигация">
      <NavLink end to="/">Главная</NavLink>
      <NavLink to="/catalog">Каталог</NavLink>
      <NavLink to="/order">Оформление</NavLink>
    </nav>
    <div className="header-actions">
      <button type="button" className="icon-btn" onClick={toggleTheme}
        aria-label={dark ? 'Включить светлую тему' : 'Включить тёмную тему'} aria-pressed={dark}>
        <Icon name={dark ? 'sun' : 'moon'} size={20} />
      </button>
      <NavLink className="bag" to="/cart" aria-label={`Корзина, товаров: ${count}`}>
        <Icon name="bag" size={19} /><span className="bag-label">Корзина</span><strong>{count}</strong>
      </NavLink>
    </div>
  </div></header>
}
