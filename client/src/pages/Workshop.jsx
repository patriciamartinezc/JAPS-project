// client/src/pages/Workshop.jsx - was workshop.html + js/workshop.js
import { Link } from "react-router-dom";
import Crud from "../components/Crud.jsx";
import useFetch from "../hooks/useFetch.js";

export default function Workshop() {
  const lists = useFetch("/lists");
  return (
    <>
      <section id="fabrics">
        <h2>Fabrics</h2>
        <p>
          We order fabric from mills in Spain, Portugal and Italy, and we can name every one of
          them. The weight is in grams per square metre.
        </p>
        <Crud
          endpoint="/fabrics"
          singular="fabric"
          plural="fabrics"
          columns={[
            { key: "name", label: "Fabric" },
            { key: "origin", label: "Mill in" },
            { key: "gsm", label: "Weight (gsm)" },
            { key: "organic", label: "Organic" },
          ]}
          fields={[
            { name: "name", label: "Name", type: "text", required: true, maxLength: 60 },
            { name: "origin", label: "Mill in", type: "select", options: lists.data?.origins ?? [], required: true },
            { name: "gsm", label: "Weight (gsm)", type: "number", required: true, integer: true, min: 20, max: 800 },
            { name: "organic", label: "Organic", type: "checkbox" },
          ]}
        />
      </section>

      <section id="workshops">
        <h2>Workshops</h2>
        <p>
          We design and pattern every garment in Madrid. A family-run workshop near Porto sews the
          batch, and we ship directly to you.
        </p>
        <Crud
          endpoint="/workshops"
          singular="workshop"
          plural="workshops"
          columns={[
            { key: "name", label: "Workshop" },
            { key: "city", label: "City" },
            { key: "employees", label: "People" },
            { key: "familyRun", label: "Family-run" },
          ]}
          fields={[
            { name: "name", label: "Name", type: "text", required: true, maxLength: 60 },
            { name: "city", label: "City", type: "text", required: true, maxLength: 40 },
            { name: "employees", label: "People who work there", type: "number", required: true, integer: true, min: 1, max: 500 },
            { name: "familyRun", label: "Family-run", type: "checkbox" },
          ]}
        />
      </section>

      <aside>
        <h2>Repairs are free for life</h2>
        <p>
          Bring a worn piece into any of our <Link to="/stores">three stores</Link> and we will mend it
          while you wait.
        </p>
      </aside>
    </>
  );
}
