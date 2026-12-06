// client/src/components/AuthForm.jsx - the sign-in and the sign-up form (Part B in the browser).
// One component, two uses: it gets the fields and an onSubmit(values) that calls the API.
// A 400 puts each message next to its field; a 401 / 409 is shown above the button.
import { useState } from "react";
import { validateEmail } from "../validateEmail.js";
import Status from "./Status.jsx";

export default function AuthForm({ idPrefix, fields, submitLabel, onSubmit }) {
  const [values, setValues] = useState(() => Object.fromEntries(fields.map((f) => [f.name, ""])));
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function check() {
    const found = {};
    for (const field of fields) {
      const value = values[field.name].trim();
      if (value === "") found[field.name] = `${field.label} is required.`;
      else if (field.type === "email" && !validateEmail(value)) found[field.name] = "Enter a valid email address.";
      else if (field.minLength && values[field.name].length < field.minLength) found[field.name] = `${field.label} must be at least ${field.minLength} characters.`;
    }
    return found;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    const problems = check();
    setErrors(problems);
    if (Object.keys(problems).length > 0) return;

    setBusy(true); // the button is disabled while the request is in flight
    try {
      await onSubmit(values);
    } catch (err) {
      const fieldErrors = {};
      for (const { field, message: text } of err.errors || []) fieldErrors[field] = text;
      setErrors(fieldErrors);
      if (Object.keys(fieldErrors).length === 0) {
        // 401 "Invalid credentials", 409 "Email already registered", or a network error
        setMessage(err.message);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="crud-form" noValidate onSubmit={handleSubmit}>
      {fields.map((field) => {
        const id = `${idPrefix}-${field.name}`;
        return (
          <p key={field.name}>
            <label htmlFor={id}>{field.label}</label>
            <input
              id={id}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              value={values[field.name]}
              aria-invalid={errors[field.name] ? "true" : undefined}
              onChange={(e) => setValues({ ...values, [field.name]: e.target.value })}
            />
            <span className="field-error">{errors[field.name]}</span>
          </p>
        );
      })}
      <Status kind="error">{message}</Status>
      <p>
        <button type="submit" disabled={busy}>{busy ? "Please wait..." : submitLabel}</button>
      </p>
    </form>
  );
}
