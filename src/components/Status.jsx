import { Link } from 'react-router-dom'

export function DataStatus({ request }) {
  if (request.loading) return <div className="loading" role="status">
    Загружаем каталог…<span /><span /><span />
  </div>
  if (request.error) return <section className="empty" role="alert">
    <h2>Каталог не загрузился</h2><p>Проверь подключение и попробуй ещё раз.</p>
    <button className="btn primary" type="button" onClick={request.retry}>Повторить загрузку</button>
  </section>
  return null
}

export function Empty({ title, children, action }) {
  return <section className="empty"><h2>{title}</h2><p>{children}</p>
    {action ?? <Link className="btn primary" to="/catalog">В каталог</Link>}
  </section>
}
