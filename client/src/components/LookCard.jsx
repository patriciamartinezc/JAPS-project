// client/src/components/LookCard.jsx - one look of the lookbook as a card.
export default function LookCard({ look, children }) {
  return (
    <article>
      <h3>{look.title}</h3>
      {look.image && <img className="product-photo" src={`/${look.image}`} alt={look.title} width="600" height="600" loading="lazy" />}
      <p>{look.description}</p>
      <p className="meta">
        {look.published ? `Season: ${look.season}` : `Season: ${look.season} (not published yet)`}
      </p>
      {children}
    </article>
  );
}
