// client/src/App.jsx - one <Route> per page of the Practice 1 site.
import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Collections from "./pages/Collections.jsx";
import Lookbook from "./pages/Lookbook.jsx";
import Stores from "./pages/Stores.jsx";
import Workshop from "./pages/Workshop.jsx";
import Cart from "./pages/Cart.jsx";
import Login from "./pages/Login.jsx";
import Layout from "./components/Layout.jsx";

// Links like /stores#contact: after the page is drawn, scroll to the element with that id.
function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Routes>
        {/* a layout route: Layout is drawn for every path inside it, and the
            matching page appears where Layout has its <Outlet /> */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/lookbook" element={<Lookbook />} />
          <Route path="/stores" element={<Stores />} />
          <Route path="/workshop" element={<Workshop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<p>Nothing here. <Link to="/">Go back to the homepage</Link>.</p>} />
        </Route>
      </Routes>
    </>
  );
}
