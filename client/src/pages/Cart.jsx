// client/src/pages/Cart.jsx - was cart.html + js/cart.js + the cart part of js/japs-cart.js
import { useState } from "react";
import { Link } from "react-router-dom";
import Crud from "../components/Crud.jsx";
import useFetch from "../hooks/useFetch.js";
import { formatPrice, useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { items, count, totalCents, changeQuantity, removeItem, emptyCart, setMessage } = useCart();
  const lists = useFetch("/lists");
  // The order-items form lists the orders, so it has to know when they change
  const [ordersVersion, setOrdersVersion] = useState(0);

  return (
    <>
      <section id="cart">
        <h2>Garments in your cart</h2>

        {items.length === 0 ? (
          <p id="cart-empty">
            Your cart is empty. Have a look through <Link to="/collections">the collections</Link> and use
            the <strong>Add to cart</strong> button under any garment to put it here.
          </p>
        ) : (
          <>
            <table id="cart-table">
              <caption>Your cart, with the price of each garment and the line total.</caption>
              <thead>
                <tr>
                  <th scope="col">Garment</th>
                  <th scope="col">Price</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Line total</th>
                  <th scope="col"><span className="visually-hidden">Remove</span></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.name}>
                    <td className="cart-garment">
                      <div className="cart-garment-line">
                        {item.image && <img src={`/${item.image}`} alt="" width="64" height="64" />}
                        <span className="cart-name">{item.name}</span>
                      </div>
                    </td>
                    <td className="cart-price cart-unit">{formatPrice(item.price)}</td>
                    <td className="cart-quantity">
                      <button type="button" className="quantity-button" aria-label={`One fewer ${item.name}`} onClick={() => changeQuantity(item.name, -1)}>−</button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button type="button" className="quantity-button" aria-label={`One more ${item.name}`} onClick={() => changeQuantity(item.name, 1)}>+</button>
                    </td>
                    <td className="cart-price cart-line">{formatPrice(item.price * item.quantity)}</td>
                    <td className="cart-remove">
                      <button type="button" className="remove-button" aria-label={`Remove ${item.name} from the cart`} onClick={() => removeItem(item.name)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" colSpan="3">Total</th>
                  <td className="cart-price" id="cart-total">{formatPrice(totalCents)}</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>

            <div id="cart-summary">
              <p>
                {count === 1 ? "1 garment" : `${count} garments`} in your cart. Shipping is free in Spain
                and Portugal, and repairs are free for life in any of our <Link to="/stores">three stores</Link>.
              </p>
              <p className="cart-actions">
                <button type="button" className="checkout-button" onClick={() => setMessage("This is a coursework site, so there is no real checkout yet.")}>
                  Go to checkout
                </button>
                <button type="button" className="text-button" onClick={emptyCart}>Empty the cart</button>
                <Link to="/collections">Keep shopping</Link>
              </p>
            </div>
          </>
        )}
      </section>

      <section id="orders">
        <h2>Orders</h2>
        <p>
          Every order belongs to a customer. Add, change or cancel them here. The garments inside each
          order are listed just below.
        </p>
        <Crud
          endpoint="/orders"
          singular="order"
          plural="orders"
          onChange={() => setOrdersVersion((n) => n + 1)}
          columns={[
            { key: "id", label: "Order" },
            { key: "customerId", label: "Customer", lookup: "customerId" },
            { key: "status", label: "Status" },
            { key: "country", label: "Ships to" },
            { key: "total", label: "Total", money: true },
          ]}
          fields={[
            { name: "customerId", label: "Customer", type: "select", required: true, optionsFrom: { endpoint: "/customers", label: (customer) => customer.fullName } },
            { name: "status", label: "Status", type: "select", options: lists.data?.orderStatuses ?? [], required: true },
            { name: "country", label: "Ships to", type: "select", options: lists.data?.countries ?? [], required: true },
            { name: "total", label: "Total (€)", type: "number", required: true, min: 0, max: 10000 },
          ]}
        />
      </section>

      <section id="order-items">
        <h2>What is in each order</h2>
        <p>One line per garment and size. Pick the order and the garment from the lists.</p>
        <Crud
          endpoint="/order-items"
          singular="order item"
          plural="order items"
          refreshKey={ordersVersion}
          columns={[
            { key: "orderId", label: "Order", lookup: "orderId" },
            { key: "garmentId", label: "Garment", lookup: "garmentId" },
            { key: "quantity", label: "Quantity" },
            { key: "size", label: "Size" },
          ]}
          fields={[
            { name: "orderId", label: "Order", type: "select", required: true, optionsFrom: { endpoint: "/orders", label: (order) => `Order #${order.id} (${order.status})` } },
            { name: "garmentId", label: "Garment", type: "select", required: true, optionsFrom: { endpoint: "/garments", label: (garment) => garment.name } },
            { name: "quantity", label: "Quantity", type: "number", required: true, integer: true, min: 1, max: 20 },
            { name: "size", label: "Size", type: "select", options: lists.data?.sizes ?? [], required: true },
          ]}
        />
      </section>

      <aside>
        <h2>Before you buy</h2>
        <p>
          Our shirts run one size large on purpose, so if you are between two sizes take the smaller
          one. Returns are free within thirty days, worn or unworn, and you can read the{" "}
          <Link to="/stores">full returns policy</Link> on the stores page.
        </p>
        <p>
          This is a coursework site, so <strong>nothing is really charged</strong> and no payment
          details are ever asked for.
        </p>
      </aside>
    </>
  );
}
