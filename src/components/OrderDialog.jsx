import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import FormField from './FormField.jsx'
import { DataStatus } from './Status.jsx'
import { initialFields, submitOrder, validateOrder } from '../utils/formValidation.js'
import { cartSummary, rub } from '../utils/shop.js'

export default function OrderDialog({ request, cart, order, onOrdered, onDismiss }) {
  const checkout = order.mode === 'cart'
  const purchase = order.mode === 'product'
  const products = request.data ?? []
  const { items, total, canCheckout } = cartSummary(products, cart)
  const [fields, setFields] = useState(initialFields)
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [confirmation, setConfirmation] = useState('')
  const form = useRef(null)
  const dialog = useRef(null)
  const active = useRef(false)
  const done = useRef(null)
  const submitted = useRef(false)

  useEffect(() => {
    active.current = true
    if (!dialog.current.open) dialog.current.showModal()
    return () => { active.current = false }
  }, [])

  useEffect(() => {
    if (confirmation) done.current.focus()
  }, [confirmation])

  const selectedProduct = products.find(product => product.id === order.productId)
  const topic = checkout ? 'Заказ из корзины' : purchase ? (selectedProduct?.name ?? '') : fields.topic
  const blocked = (checkout && !canCheckout) || (purchase && !selectedProduct?.available)
  const quantity = order.quantity ?? 1
  const orderTotal = checkout ? total : (selectedProduct?.price ?? 0) * quantity
  const title = checkout || purchase ? 'Оформление заказа' : 'Заявка'
  const lockedTopic = checkout || purchase

  function close() {
    dialog.current.close()
    onDismiss()
  }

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
    setConfirmation(lockedTopic ? `Заказ на ${rub(orderTotal)} подготовлен.` : 'Заявка подготовлена.')
    if (checkout) onOrdered()
    setFields(initialFields)
    setBusy(false)
    submitted.current = false
  }

  return <dialog className="order-dialog" ref={dialog} aria-labelledby="order-title" onCancel={event => {
    event.preventDefault()
    close()
  }}>
    <header className="modal-heading">
      <div><h2 id="order-title">{confirmation || title}</h2>
        {!confirmation && <p>Демонстрационная форма. Используй тестовые контакты.</p>}
      </div>
      <button className="icon-btn" type="button" aria-label="Закрыть окно" onClick={close}><Icon name="close" /></button>
    </header>
    {confirmation ? <div className="confirmation">
      <span className="confirmation-icon"><Icon name="check" size={26} /></span>
      <p>Заявка прошла проверку. Данные не отправлялись.</p>
      <button className="btn primary" type="button" ref={done} onClick={close}>Готово</button>
    </div> : <div className="split order-layout">
      <form className="order-form" ref={form} onSubmit={submit} noValidate aria-busy={busy}>
        {Object.values(errors).some(Boolean) && <p className="field-error" role="alert">Проверь выделенные поля.</p>}
        <fieldset disabled={busy}>
          <div className="form-grid">
            <FormField id="name" label="Имя" error={errors.name}><input required value={fields.name} onChange={update} autoComplete="name" maxLength={80} /></FormField>
            <FormField id="phone" label="Телефон" error={errors.phone}><input required type="tel" value={fields.phone} onChange={update} autoComplete="tel" placeholder="+7 999 123-45-67" /></FormField>
          </div>
          <FormField id="email" label="E-mail" error={errors.email}><input required type="email" value={fields.email} onChange={update} autoComplete="email" placeholder="player@example.com" /></FormField>
          <FormField id="topic" label={lockedTopic ? 'Товар или заказ' : 'Товар или тема заявки'} error={errors.topic}>
            {lockedTopic ? <input readOnly value={topic} /> : <select required value={topic} onChange={update}>
              <option value="">Выбери тему</option><option value="availability">Наличие и размеры</option>
              <option value="delivery">Доставка и самовывоз</option><option value="other">Другой вопрос</option>
              {products.map(product => <option key={product.id} value={`#${product.id}`}>{product.name}</option>)}
            </select>}
          </FormField>
          {!lockedTopic && request.error && <DataStatus request={request} />}
          <FormField id="comment" label="Комментарий · необязательно" error={errors.comment}>
            <textarea value={fields.comment} onChange={update} rows="4" maxLength={500} placeholder="Например, уточни размер или условия самовывоза." />
          </FormField>
          <div className="consent"><label>
            <input id="consent" name="consent" type="checkbox" required checked={fields.consent} onChange={update}
              aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? 'consent-error' : undefined} />
            Согласен на обработку данных для оформления заявки
          </label>{errors.consent && <span id="consent-error" className="field-error">{errors.consent}</span>}</div>
          <div className="button-row"><button type="submit" className="btn primary" disabled={blocked}>{busy ? 'Подготавливаем…' : 'Отправить заявку'}</button><button type="button" className="btn secondary" onClick={close}>Отмена</button></div>
        </fieldset>
      </form>
      <aside className="summary">
        <h3>{lockedTopic ? 'Состав заказа' : 'Что указать в заявке'}</h3>
        {lockedTopic && (request.loading || request.error) ? <DataStatus request={request} /> :
          checkout ? <>
            {items.map(item => <p className="summary-line" key={item.id}>{item.name} <strong>× {item.quantity}</strong></p>)}
            {canCheckout ? <div className="sum"><span>Итого</span><strong>{rub(total)}</strong></div> :
              <p>Проверь наличие товаров в корзине.</p>}
          </> : purchase ? <>
            {selectedProduct?.available ? <>
              <p>{selectedProduct.name} · {quantity} шт.</p>
              <div className="sum"><span>Итого</span><strong>{rub(orderTotal)}</strong></div>
            </> : <p>Этот товар сейчас недоступен для заказа.</p>}
          </> : <p>Выбери товар из каталога или задай вопрос о наличии, размерах и доставке.</p>}
      </aside>
    </div>}
  </dialog>
}
