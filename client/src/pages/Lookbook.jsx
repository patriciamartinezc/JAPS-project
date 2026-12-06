// client/src/pages/Lookbook.jsx - was lookbook.html + js/lookbook.js
import { Link } from "react-router-dom";
import Crud from "../components/Crud.jsx";
import LookCard from "../components/LookCard.jsx";
import useFetch from "../hooks/useFetch.js";

export default function Lookbook() {
  const lists = useFetch("/lists");
  return (
    <>
      <section id="looks">
        <h2>Autumn 2026 and Spring 2026</h2>
        <p>
          The autumn photographs were taken on the roof of our workshop in Madrid in September 2026,
          in one afternoon, with no studio lighting. Everyone in these pictures works at JAPS or sews
          for us. You can buy every piece shown here on <Link to="/collections">the collections page</Link>.
          The spring set was shot the previous season in Cádiz.
        </p>
        <Crud
          endpoint="/looks"
          singular="look"
          plural="looks"
          cards
          renderCard={(look, actions) => <LookCard look={look}>{actions}</LookCard>}
          fields={[
            { name: "title", label: "Title", type: "text", required: true, maxLength: 80 },
            { name: "season", label: "Season", type: "select", options: lists.data?.seasons ?? [], required: true },
            { name: "description", label: "Description", type: "text", required: true, maxLength: 300 },
            { name: "published", label: "Published", type: "checkbox" },
            { name: "image", label: "Image path (optional)", type: "text", maxLength: 120 },
          ]}
        />
      </section>

      <aside>
        <h3>Behind the shoot</h3>
        <p>
          All our photographs are taken on film by the same photographer, and we publish them
          unretouched. We think clothes should look <strong>worn, not rendered</strong>.
        </p>
      </aside>
    </>
  );
}
