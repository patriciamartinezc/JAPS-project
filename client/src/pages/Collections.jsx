// client/src/pages/Collections.jsx - was collections.html + js/collections.js
import { useState } from "react";
import { Link } from "react-router-dom";
import Crud from "../components/Crud.jsx";
import Status from "../components/Status.jsx";
import GarmentCard from "../components/GarmentCard.jsx";
import useFetch from "../hooks/useFetch.js";
import useDebounce from "../hooks/useDebounce.js";
import { useAuth } from "../context/AuthContext.jsx";
import { errorText } from "../api.js";

const capitalise = (text) => text.charAt(0).toUpperCase() + text.slice(1);

export default function Collections() {
  const { isAdmin } = useAuth();
  const lists = useFetch("/lists"); // the categories come from the API, not from the HTML

  // useState: the three filters. The search is debounced; the selects are not.
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [inStock, setInStock] = useState("");
  const debouncedSearch = useDebounce(search);

  // ?search=trench&category=jackets&inStock=true - only the filters that have a value.
  // When this string changes, <Crud> asks the SERVER again (its useEffect depends on it).
  const params = new URLSearchParams();
  if (debouncedSearch.trim() !== "") params.set("search", debouncedSearch.trim());
  if (category !== "") params.set("category", category);
  if (inStock !== "") params.set("inStock", inStock);
  const query = params.toString() === "" ? "" : "?" + params.toString();

  // The reviews form lists the garments, so it has to know when they change
  const [garmentsVersion, setGarmentsVersion] = useState(0);

  const categories = lists.data?.categories ?? [];

  return (
    <>
      <section id="garments">
        <h2>The collection</h2>
        <p>
          Everything JAPS currently makes. Our shirts are cut wide through the body and short in the
          hem so they sit well untucked, and every piece is made from a fabric we can name and
          trace. The <Link to="/lookbook">lookbook</Link> shows how they layer together. Search by
          name or pick a category: the filtering happens on the server.
        </p>

        {lists.error && <Status kind="error">{`Could not load the categories: ${errorText(lists.error)}`}</Status>}

        <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
          <p>
            <label htmlFor="search">Search by name</label>
            <input type="text" id="search" name="search" placeholder="trench, silk, trouser..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </p>
          <p>
            <label htmlFor="filter-category">Category</label>
            <select id="filter-category" name="category" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{capitalise(c)}</option>
              ))}
            </select>
          </p>
          <p>
            <label htmlFor="filter-stock">Availability</label>
            <select id="filter-stock" name="inStock" value={inStock} onChange={(e) => setInStock(e.target.value)}>
              <option value="">Everything</option>
              <option value="true">In stock</option>
              <option value="false">Sold out</option>
            </select>
          </p>
        </form>

        <Crud
          endpoint="/garments"
          singular="garment"
          plural="garments"
          cards
          renderCard={(garment, actions) => <GarmentCard garment={garment}>{actions}</GarmentCard>}
          query={query}
          emptyMessage="No garment matches those filters."
          // the authorization rule of Part B, in the UI: only an admin sees the form and the buttons
          canEdit={isAdmin}
          lockedMessage="Only administrators can add, edit or delete garments. Log in with an admin account to do it."
          onChange={() => setGarmentsVersion((n) => n + 1)}
          fields={[
            { name: "name", label: "Name", type: "text", required: true, maxLength: 60 },
            { name: "category", label: "Category", type: "select", options: categories, required: true },
            { name: "price", label: "Price (€)", type: "number", required: true, min: 1, max: 2000 },
            { name: "material", label: "Material", type: "text", required: true, maxLength: 80 },
            { name: "inStock", label: "In stock", type: "checkbox" },
            { name: "image", label: "Image path (optional)", type: "text", maxLength: 120 },
          ]}
        />
      </section>

      <section id="reviews">
        <h2>What customers say</h2>
        <p>
          Wore something of ours? Tell us how it holds up. Every review is about one garment, so
          pick it from the list.
        </p>
        <Crud
          endpoint="/reviews"
          singular="review"
          plural="reviews"
          refreshKey={garmentsVersion}
          columns={[
            { key: "garmentId", label: "Garment", lookup: "garmentId" },
            { key: "author", label: "Author" },
            { key: "rating", label: "Rating (1-5)" },
            { key: "comment", label: "Comment" },
          ]}
          fields={[
            { name: "garmentId", label: "Garment", type: "select", required: true, optionsFrom: { endpoint: "/garments", label: (garment) => garment.name } },
            { name: "author", label: "Your name", type: "text", required: true, maxLength: 40 },
            { name: "rating", label: "Rating (1 to 5)", type: "number", required: true, integer: true, min: 1, max: 5 },
            { name: "comment", label: "Comment", type: "text", required: true, maxLength: 300 },
          ]}
        />
      </section>

      <aside>
        <h3>Stock and restocks</h3>
        <p>
          Sold out in your size? We restock twice a year and we do not run waiting lists. Sign in to
          your account to save a piece and get an email the day it comes back.
        </p>
        <p><Link to="/login">Log in to your JAPS account</Link></p>
      </aside>
    </>
  );
}
