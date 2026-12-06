// client/src/components/GarmentCard.jsx - one garment as a card (was js/cards.js).
// Used by the home page ("New in") and the collections page. `children` is where
// the Edit / Delete buttons go when the page shows them.
import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";

export default function GarmentCard({ garment, children }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  function handleAdd() {
    addItem(garment);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <article>
      <h3>{garment.name}</h3>
      {garment.image && (
        <img className="product-photo portrait" src={`/${garment.image}`} alt={`${garment.name}, ${garment.category}`} width="300" height="400" loading="lazy" />
      )}
      <p>
        {garment.material}. <span className="price">{garment.price} €</span>. Category: {garment.category}.
      </p>
      <p className="buy-row">
        {garment.inStock ? (
          <button type="button" className={`add-to-cart${justAdded ? " is-added" : ""}`} onClick={handleAdd}>
            {justAdded ? "Added ✓" : "Add to cart"}
          </button>
        ) : (
          <span className="sold-out">Sold out</span>
        )}
      </p>
      {children}
    </article>
  );
}
