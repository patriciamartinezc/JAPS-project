// client/src/components/StoreCard.jsx - one store as a card.
export default function StoreCard({ store, children }) {
  return (
    <article>
      <h3>{`${store.city} - ${store.address}`}</h3>
      {store.image && <img className="store-photo" src={`/${store.image}`} alt={`Shop front of the ${store.name} store`} width="600" height="400" loading="lazy" />}
      <p>{`${store.name}. ${store.opensSunday ? "Open on Sundays." : "Closed on Sundays."}`}</p>
      <h4>Opening hours</h4>
      <p>{store.hours}</p>
      {children}
    </article>
  );
}
