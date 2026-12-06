// client/src/pages/Login.jsx - was login.html + js/login.js, now with the real login of Part B
import { Link, useNavigate } from "react-router-dom";
import Crud from "../components/Crud.jsx";
import AuthForm from "../components/AuthForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { user, login, signup, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <section id="sign-in">
        <h2>Sign in to your account</h2>

        {user ? (
          <>
            <p>You are logged in as <strong>{user.name}</strong> ({user.email}), role: {user.role}.</p>
            <p><button type="button" onClick={logout}>Log out</button></p>
          </>
        ) : (
          <>
            <p>
              Use the email address you signed up with. No account yet? <a href="#sign-up">Create one below</a>{" "}
              - or you do not need an account to shop at all: <Link to="/collections">browse the collections</Link>.
            </p>
            <AuthForm
              idPrefix="login"
              submitLabel="Sign in"
              fields={[
                { name: "email", label: "Email address", type: "email", autoComplete: "email" },
                { name: "password", label: "Password", type: "password", autoComplete: "current-password", minLength: 8 },
              ]}
              onSubmit={async ({ email, password }) => {
                await login(email, password);
                navigate("/");
              }}
            />
          </>
        )}
        <p>
          Forgotten your password? Email <a href="mailto:hello@japs.example">hello@japs.example</a> and we
          will send you a reset link. We <strong>never</strong> ask for your password by email.
        </p>
      </section>

      {!user && (
        <section id="sign-up">
          <h2>Create an account</h2>
          <p>
            If you have never signed in before, this takes a minute. New accounts are customers; the
            admin accounts come from the seed.
          </p>
          <AuthForm
            idPrefix="signup"
            submitLabel="Create account"
            fields={[
              { name: "name", label: "Full name", type: "text", autoComplete: "name" },
              { name: "email", label: "Email address", type: "email", autoComplete: "email" },
              { name: "password", label: "Password (at least 8 characters)", type: "password", autoComplete: "new-password", minLength: 8 },
            ]}
            onSubmit={async ({ name, email, password }) => {
              await signup(name, email, password);
              await login(email, password); // signing up does not log you in by itself
              navigate("/");
            }}
          />
        </section>
      )}

      <section id="customers">
        <h2>Our customers</h2>
        <p>
          The customers of the shop (the people who order and leave repairs), as in Practice 1: see, add,
          edit or delete them here.
        </p>
        <Crud
          endpoint="/customers"
          singular="customer"
          plural="customers"
          columns={[
            { key: "fullName", label: "Name" },
            { key: "email", label: "Email" },
            { key: "city", label: "City" },
            { key: "newsletter", label: "Restock emails" },
          ]}
          fields={[
            { name: "fullName", label: "Full name", type: "text", required: true, maxLength: 60 },
            { name: "email", label: "Email address", type: "email", required: true, maxLength: 80 },
            { name: "city", label: "City", type: "text", required: true, maxLength: 40 },
            { name: "newsletter", label: "Email me when a piece I want is back in stock", type: "checkbox" },
          ]}
        />
      </section>

      <section id="account-benefits">
        <h2>What an account gives you</h2>
        <p>
          A JAPS account is mostly a record of what you already own, so our tailors know which fabric a
          piece was cut from when you bring it in to be mended.
        </p>
        <ul>
          <li>Your order history and invoices</li>
          <li>Your saved sizes, per garment</li>
          <li>Restock emails for pieces you marked as <span>sold out</span></li>
          <li>The status of any repair you left in a store</li>
        </ul>
      </section>

      <aside>
        <h3>Trouble signing in?</h3>
        <p>
          Our <Link to="/stores#contact">contact details</Link> are on the stores page.
        </p>
      </aside>
    </>
  );
}
