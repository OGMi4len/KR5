import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return <section className="shell page empty not-found">
    <p className="eyebrow">Ошибка 404</p><h1>Страница не найдена</h1>
    <p>Проверь адрес или вернись на главную.</p>
    <Link className="btn primary" to="/">На главную</Link>
  </section>
}
