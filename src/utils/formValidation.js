export const initialFields = { name: '', email: '', phone: '', topic: '', comment: '', consent: false }

export function validateOrder(fields) {
  const errors = {}
  if (fields.name.trim().length < 2) errors.name = 'Введи имя из двух или более символов.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = 'Введи e-mail, например player@example.com.'
  const phone = fields.phone.replace(/[\s()-]/g, '')
  if (!/^\+?[0-9]{10,15}$/.test(phone)) errors.phone = 'Введи номер телефона с 10–15 цифрами.'
  if (!fields.topic.trim()) errors.topic = 'Выбери тему заявки.'
  if (fields.comment.length > 500) errors.comment = 'Сократи комментарий до 500 символов.'
  if (!fields.consent) errors.consent = 'Подтверди согласие на обработку данных.'
  return errors
}

export function submitOrder() {
  return new Promise(resolve => setTimeout(resolve, 650))
}
