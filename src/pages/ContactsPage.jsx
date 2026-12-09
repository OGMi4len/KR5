import StoreContacts, { storeAddress, storeMapLink } from '../components/StoreContacts.jsx'

const mapEmbed = 'https://yandex.ru/map-widget/v1/?ll=37.406585%2C55.732728&pt=37.406585%2C55.732728%2Cpm2gnm&z=17'

export default function ContactsPage({ onInquiry }) {
  return <section className="shell page">
    <h1>Контакты</h1>
    <div className="contacts-layout">
      <section className="summary contacts-panel">
        <h2>Связь с магазином</h2>
        <StoreContacts />
        <button type="button" className="btn primary" onClick={onInquiry}>Оставить заявку</button>
      </section>
      <figure className="contact-map">
        <iframe src={mapEmbed} title={`Яндекс Карты — ${storeAddress}`} width="640" height="360"
          loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        <figcaption><a href={storeMapLink} target="_blank" rel="noreferrer">Открыть в Яндекс Картах</a></figcaption>
      </figure>
    </div>
  </section>
}
