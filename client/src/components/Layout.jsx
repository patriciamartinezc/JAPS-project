// client/src/components/Layout.jsx - the frame that stays on screen on every page:
// header + nav, footer, and the cart toast. The page itself (Home, Collections...)
// is drawn where <Outlet /> is. In Practice 1 this markup was copied into each HTML file.
import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/collections", label: "Collections" },
  { to: "/lookbook", label: "Lookbook" },
  { to: "/stores", label: "Stores" },
  { to: "/workshop", label: "Workshop" },
];

// The title (h1) and the tagline under it change with the page.
const PAGES = {
  "/": { title: "JAPS", tagline: "Everyday clothing made to last. Designed in Madrid, sewn in Portugal.", tab: "JAPS – Everyday clothing made to last", home: true },
  "/collections": { title: "Collections", tagline: "Everything JAPS currently makes, in one place." },
  "/lookbook": { title: "Lookbook", tagline: "How the collections look on real people, shot twice a year." },
  "/stores": { title: "Stores", tagline: "Three shops, all with a tailor on site and free repairs." },
  "/workshop": { title: "Workshop", tagline: "Where our fabric comes from and who sews it." },
  "/cart": { title: "Your cart", tagline: "Everything you have picked out, in one place." },
  "/login": { title: "Log in", tagline: "Sign in to see your orders, saved sizes and repair tickets." },
};
const NOT_FOUND = { title: "Not found", tagline: "This page does not exist." };

export default function Layout() {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const { count, message } = useCart();

  const page = PAGES[pathname] || NOT_FOUND;

  // the tab title, as each HTML page had in its <title>
  useEffect(() => {
    document.title = page.tab || `${page.title} – JAPS`;
  }, [page]);

  return (
    <>
      <header>
        <div className="brand">
          <img className="brand-logo" src="/japs-logo.svg" alt={page.home ? "" : "JAPS"} width="96" height="96" />
          <h1>{page.title}</h1>
        </div>
        <p>{page.tagline}</p>

        <nav>
          <ul>
            {LINKS.map((link) => (
              // NavLink adds aria-current="page" to the link of the page we are on
              <li key={link.to}>
                <NavLink to={link.to} end>{link.label}</NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/cart">
                Cart {count > 0 && <span className="cart-count">{count}</span>}
              </NavLink>
            </li>
            {user ? (
              <>
                <li><span className="nav-user">{user.name} ({user.role})</span></li>
                <li><button type="button" className="button-secondary" onClick={logout}>Log out</button></li>
              </>
            ) : (
              <li><NavLink to="/login">Log in</NavLink></li>
            )}
          </ul>
        </nav>
      </header>

      {/* the page of the current route goes here */}
      <main>
        <Outlet />
      </main>

      <footer>
        <p>&copy; 2026 JAPS. All rights reserved.</p>
        <ul>
          <li><Link to="/">Back to homepage</Link></li>
          <li><Link to="/stores#contact">Contact us</Link></li>
          <li><a href="https://www.instagram.com/japs.studio">Follow JAPS on Instagram</a></li>
        </ul>
      </footer>

      {/* the toast that confirms an addition to the cart (a live region) */}
      <p className={`cart-toast${message ? " is-visible" : ""}`} role="status">{message}</p>
    </>
  );
}
