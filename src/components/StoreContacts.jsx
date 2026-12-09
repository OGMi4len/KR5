import Icon from './Icon.jsx'

export const storeAddress = 'Москва, ул. Боженко, д. 14, корп. 1'
export const storeMapLink = 'https://yandex.ru/maps/213/moscow/house/ulitsa_bozhenko_14k1/Z04YcgdmTE0CQFtvfXtyc3thYw%3D%3D/?ll=37.406585%2C55.732728&z=17'

export default function StoreContacts() {
  return <address className="store-address">
    <ul className="contact-list">
      <li><Icon name="pin" size={19} /><a href={storeMapLink} target="_blank" rel="noreferrer">{storeAddress}</a></li>
      <li><Icon name="phone" size={19} /><a href="tel:+79252328798">+7 (925) 232-87-98</a></li>
      <li><Icon name="mail" size={19} /><a href="mailto:misha_stepanov_07@mail.ru">misha_stepanov_07@mail.ru</a></li>
      <li><Icon name="clock" size={19} /><span>Пн–сб, 10:00–18:00<br />Вс — выходной</span></li>
    </ul>
  </address>
}
