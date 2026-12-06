// client/src/pages/Home.jsx - was index.html + js/index.js
import { Link } from "react-router-dom";
import Status from "../components/Status.jsx";
import GarmentCard from "../components/GarmentCard.jsx";
import useFetch from "../hooks/useFetch.js";
import { errorText } from "../api.js";

export default function Home() {
  const newIn = useFetch("/garments?search=trench"); // the "New in" card
  const stats = useFetch("/garments/stats");         // "JAPS in numbers"

  return (
    <>
      <section id="new-in">
        <h2>New in this week</h2>
        <p>
          Four new jackets landed on Monday, led by a short check trench in
          shower-proof waxed cotton. Stock is limited to <strong>40 units per size</strong>, so sizes
          sell out quickly. <Link to="/collections">Browse the full collection</Link> to see every
          piece we currently make.
        </p>
        <div className="card-grid">
          {newIn.data && newIn.data.length > 0 && <GarmentCard garment={newIn.data[0]} />}
        </div>
        {newIn.loading && <Status>Loading the new arrival...</Status>}
        {newIn.error && <Status kind="error">{`Could not load the new arrival: ${errorText(newIn.error)}. Is the server running (npm start)?`}</Status>}
        {newIn.data && newIn.data.length === 0 && <Status>Nothing new this week.</Status>}
      </section>

      <section id="stats">
        <h2>JAPS in numbers</h2>
        <p>
          These numbers are not typed here: they are counted by the server every time this page
          opens, so they change as soon as a garment is added, edited or removed on{" "}
          <Link to="/collections">the collections page</Link>.
        </p>
        {stats.loading && <Status>Loading the numbers...</Status>}
        {stats.error && <Status kind="error">{`Could not load the numbers: ${errorText(stats.error)}. Is the server running (npm start)?`}</Status>}
        {stats.data && stats.data.total === 0 && <Status>There are no garments yet, so there is nothing to count.</Status>}
        {stats.data && stats.data.total > 0 && (
          <>
            <dl className="stats-grid">
              <div><dt>Garments</dt><dd>{stats.data.total}</dd></div>
              <div><dt>In stock</dt><dd>{stats.data.inStock}</dd></div>
              <div><dt>Average price</dt><dd>{stats.data.averagePrice} €</dd></div>
            </dl>
            <ul>
              {Object.entries(stats.data.byCategory).map(([category, count]) => (
                <li key={category}>{`${category}: ${count}`}</li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section id="season">
        <h2>Autumn 2026 lookbook</h2>
        <p>
          This season we photographed the whole collection in a single afternoon on the roof of our
          Madrid workshop. The idea was to show the clothes <em>as people actually wear them</em>,
          wrinkles included. <Link to="/lookbook#looks" title="Jump straight to the Autumn 2026 photographs">Jump to the autumn photographs</Link>.
        </p>
        <img
          className="collage"
          src="/images/autumn-2026-collage.jpg"
          alt="Autumn 2026 collage: a checked overshirt worn over a blue shirt and jeans, pinstripe pleated trousers, a belted sleeveless top and a brown leather shoulder bag"
          width="1600"
          height="960"
        />
      </section>

      <section id="how-we-make-it">
        <h2>How we make our clothes</h2>
        <p>
          JAPS runs on small batches. We produce twice a year, we never discount, and we publish the
          cost breakdown of every garment. If a piece does not sell, we remake it in a different
          colour instead of destroying it.
        </p>
        <ol>
          <li>We design and pattern the garment in Madrid.</li>
          <li>We order fabric from mills in Spain, Portugal and Italy.</li>
          <li>A family-run workshop near Porto sews the batch.</li>
          <li>We ship directly to you, with no middle warehouse.</li>
        </ol>
        <p>
          Repairs are free for life. Bring a worn piece into any of our <Link to="/stores">three stores</Link> and
          we will mend it while you wait.
        </p>
      </section>

      <aside>
        <h3>Not sure about your size?</h3>
        <p>
          Our shirts run one size large on purpose. If you are between two sizes, take the smaller
          one. You can also email <a href="mailto:fit@japs.example">fit@japs.example</a> with your
          measurements and we will answer within a day.
        </p>
      </aside>
    </>
  );
}
