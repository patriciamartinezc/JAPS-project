// client/src/pages/Stores.jsx - was stores.html + js/stores.js
import { useState } from "react";
import { Link } from "react-router-dom";
import Crud from "../components/Crud.jsx";
import StoreCard from "../components/StoreCard.jsx";
import useFetch from "../hooks/useFetch.js";

export default function Stores() {
  const lists = useFetch("/lists");
  // The repairs form lists the stores, so it has to know when they change
  const [storesVersion, setStoresVersion] = useState(0);

  return (
    <>
      <section id="shops">
        <h2>Where to find us</h2>
        <p>
          Every JAPS store carries the full collection in every size, so you can try a piece before
          ordering it. Walk in with a garment that needs mending and our tailor will fix it while you
          wait, <strong>free of charge</strong>, for as long as you own it.
        </p>
        <Crud
          endpoint="/stores"
          singular="store"
          plural="stores"
          cards
          renderCard={(store, actions) => <StoreCard store={store}>{actions}</StoreCard>}
          onChange={() => setStoresVersion((n) => n + 1)}
          fields={[
            { name: "name", label: "Name", type: "text", required: true, maxLength: 60 },
            { name: "city", label: "City", type: "select", options: lists.data?.cities ?? [], required: true },
            { name: "address", label: "Address", type: "text", required: true, maxLength: 80 },
            { name: "hours", label: "Opening hours", type: "text", required: true, maxLength: 160 },
            { name: "opensSunday", label: "Open on Sundays", type: "checkbox" },
            { name: "image", label: "Image path (optional)", type: "text", maxLength: 120 },
          ]}
        />
      </section>

      <section id="repairs">
        <h2>Repairs left in our stores</h2>
        <p>
          Every repair is free for life. Each one is left by a customer in one of the stores, so both
          are picked from a list.
        </p>
        <Crud
          endpoint="/repairs"
          singular="repair"
          plural="repairs"
          refreshKey={storesVersion}
          columns={[
            { key: "customerId", label: "Customer", lookup: "customerId" },
            { key: "storeId", label: "Store", lookup: "storeId" },
            { key: "description", label: "What needs mending" },
            { key: "status", label: "Status" },
          ]}
          fields={[
            { name: "customerId", label: "Customer", type: "select", required: true, optionsFrom: { endpoint: "/customers", label: (customer) => customer.fullName } },
            { name: "storeId", label: "Store", type: "select", required: true, optionsFrom: { endpoint: "/stores", label: (store) => store.name } },
            { name: "description", label: "What needs mending", type: "text", required: true, maxLength: 200 },
            { name: "status", label: "Status", type: "select", options: lists.data?.repairStatuses ?? [], required: true },
          ]}
        />
      </section>

      <section id="contact">
        <h2>Contact us</h2>
        <p>
          The fastest way to reach us is email; we answer every message within one working day. For
          questions about sizing, tell us your usual size in another brand and we will convert it.
        </p>
        <ul>
          <li>General questions: <a href="mailto:hello@japs.example">hello@japs.example</a></li>
          <li>Sizing and fit: <a href="mailto:fit@japs.example">fit@japs.example</a></li>
          <li>Repairs and returns: <a href="mailto:repairs@japs.example">repairs@japs.example</a></li>
          <li>Phone, Madrid store: <a href="tel:+34910000000" title="Calls answered 10:00 to 20:00 CET">+34 910 000 000</a></li>
        </ul>
        <p>
          We do not use social media for customer service, but we do post every restock on{" "}
          <a href="https://www.instagram.com/japs.studio">our Instagram account</a>. Already a
          customer? <Link to="/login">Sign in</Link> to see your order history and repair tickets.
        </p>
      </section>

      <aside>
        <h3>Returns</h3>
        <p>
          Thirty days, worn or unworn, no questions. Returns are free in <span>Spain</span> and{" "}
          <span>Portugal</span>, and cost 6&nbsp;€ everywhere else in Europe.
        </p>
      </aside>
    </>
  );
}
