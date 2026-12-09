import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import FormField from '../components/FormField.jsx'
import { DataStatus } from '../components/Status.jsx'
import { initialFields, submitOrder, validateOrder } from '../utils/formValidation.js'
import { cartSummary, rub } from '../utils/shop.js'

export default function OrderPage({ request, cart, onOrdered }) {
  const [params] = useSearchParams()
  const checkout = params.get('from') === 'cart'
  const requestedProduct = params.get('product')
  const products = request.data ?? []
  const { items, total, canCheckout } = cartSummary(products, cart)
  const [fields, setFields] = useState(initialFields)
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [confirmation, setConfirmation] = useState('')
  const form = useRef(null)
  const dialog = useRef(null)
  const active = useRef(false)
  const submitted = useRef(false)

  useEffect(() => {
    active.current = true
    return () => { active.current = false }
  }, [])

  useEffect(() => {
    if (confirmation) dialog.current.showModal()
  }, [confirmation])

  const selectedProduct = products.find(product => product.id === requestedProduct)
  const topic = checkout ? 'Заказ из корзины' : (fields.topic || (selectedProduct ? `#${selectedProduct.id}` : ''))
  const blocked = checkout && !canCheckout

  function update(event) {
    const { name, type, value, checked } = event.target
    setFields(previous => ({ ...previous, [name]: type === 'checkbox' ? checked : value }))
    setErrors(previous => ({ ...previous, [name]: undefined }))
  }

  async function submit(event) {
    event.preventDefault()
    if (submitted.current || blocked) return
    const problems = validateOrder({ ...fields, topic })
    setErrors(problems)
    const first = Object.keys(problems)[0]
    if (first) {
      form.current.elements.namedItem(first)?.focus()
      return
    }
    submitted.current = true
    setBusy(true)
    await submitOrder()
    if (!active.current) return
    setConfirmation(checkout ? `Заказ на ${rub(total)} подготовлен.` : 'Заявка подготовлена.')
    if (checkout) onOrdered()
    setFields(initialFields)
    setBusy(false)
    submitted.current = false
  }

  return <section className="shell page">
    <h1>{checkout ? 'Оформление заказа' : 'Заявка'}</h1>
    <p className="intro">Демонстрационная форма. Введи тестовые контактные данные.</p>
    <div className="split order-layout">
      <form className="order-form" ref={form} onSubmit={submit} noValidate aria-busy={busy}>
        {Object.values(errors).some(Boolean) && <p className="field-error" role="alert">Проверь выделенные поля.</p>}
        <fieldset disabled={busy}>
          <div className="form-grid">
            <FormField id="name" label="Имя" error={errors.name}><input required value={fields.name} onChange={update} autoComplete="name" maxLength={80} /></FormField>
            <FormField id="phone" label="Телефон" error={errors.phone}><input required type="tel" value={fields.phone} onChange={update} autoComplete="tel" placeholder="+7 999 123-45-67" /></FormField>
          </div>
          <FormField id="email" label="E-mail" error={errors.email}><input required type="email" value={fields.email} onChange={update} autoComplete="email" placeholder="player@example.com" /></FormField>
          <FormField id="topic" label={checkout ? 'Тема заявки' : 'Товар или тема заявки'} error={errors.topic}>
            {checkout ? <input readOnly value={topic} /> : <select required value={topic} onChange={update}>
              <option value="">Выбери тему</option><option value="availability">Наличие и размеры</option>
              <option value="delivery">Доставка и самовывоз</option><option value="other">Другой вопрос</option>
              {products.map(product => <option key={product.id} value={`#${product.id}`}>{product.name}</option>)}
            </select>}
          </FormField>
          {!checkout && request.error && <DataStatus request={request} />}
          <FormField id="comment" label="Комментарий · необязательно" error={errors.comment}>
            <textarea value={fields.comment} onChange={update} rows="4" maxLength={500} placeholder="Например, уточни размер или условия самовывоза." />
          </FormField>
          <div className="consent"><label>
            <input id="consent" name="consent" type="checkbox" required checked={fields.consent} onChange={update}
              aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? 'consent-error' : undefined} />
            Согласен на обработку данных для оформления заявки
          </label>{errors.consent && <span id="consent-error" className="field-error">{errors.consent}</span>}</div>
          <button type="submit" className="btn primary" disabled={blocked}>{busy ? 'Подготавливаем…' : 'Отправить заявку'}</button>
        </fieldset>
      </form>
      <aside className="summary">
        <h2>{checkout ? 'Состав заказа' : 'Заявка о товаре'}</h2>
        {checkout ? <>
          {request.loading || request.error ? <DataStatus request={request} /> :
            items.map(item => <p className="summary-line" key={item.id}>{item.name} <strong>× {item.quantity}</strong></p>)}
          {canCheckout ? <div className="sum"><span>Итого</span><strong>{rub(total)}</strong></div> :
            !request.loading && !request.error && <p>Чтобы оформить заказ, проверь товары в корзине.</p>}
          <Link className="back" to="/cart">К корзине</Link>
        </> : <p>{selectedProduct ? selectedProduct.name : 'Можно уточнить наличие, выбрать размер или спросить про доставку.'}</p>}
      </aside>
    </div>
    <dialog ref={dialog} onClose={() => setConfirmation('')} aria-labelledby="confirmation-title">
      <span className="confirmation-icon"><Icon name="check" size={26} /></span>
      <h2 id="confirmation-title">{confirmation}</h2>
      <p>Данные никуда не отправлены. Это демонстрация оформления.</p>
      <button className="btn primary" type="button" autoFocus onClick={() => dialog.current.close()}>Готово</button>
    </dialog>
  </section>
}
