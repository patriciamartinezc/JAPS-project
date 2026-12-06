// client/src/components/Crud.jsx - list + create + edit + delete for ONE resource.
// This is public/js/crud.js (setupCrud) rewritten as a React component. The DOM
// code (createElement, replaceChildren) is gone: React draws the list and the
// form from STATE.
//
//   useState   -> the list of items, the loading and error flags, the options of the selects
//   useReducer -> the form (values, field errors, which item is being edited)
//   useEffect  -> load the list when the page opens or a filter changes
//
// A field is { name, label, type, required, maxLength, min, max, integer }:
//   type "text" | "email" | "number" | "checkbox" | "select"
//   a select takes options: ["a", "b"]  (a fixed list, which the page got from /api/lists)
//   or optionsFrom: { endpoint, label(item) }  (the ids of another resource)
import { Fragment, useEffect, useReducer, useState } from "react";
import { apiRequest, errorText } from "../api.js";
import { validateEmail } from "../validateEmail.js";
import Status from "./Status.jsx";

// ---------- the form reducer ----------

function emptyValues(fields) {
  const values = {};
  for (const field of fields) values[field.name] = field.type === "checkbox" ? false : "";
  return values;
}

function initialForm(fields) {
  return { values: emptyValues(fields), errors: {}, editingId: null, status: null };
}

// One function describes every way the form can change.
function formReducer(state, action) {
  switch (action.type) {
    case "change":
      return { ...state, values: { ...state.values, [action.name]: action.value } };
    case "edit": {
      const values = {};
      for (const field of action.fields) {
        const value = action.item[field.name];
        values[field.name] = field.type === "checkbox" ? Boolean(value) : value === undefined || value === null ? "" : String(value);
      }
      return { values, errors: {}, editingId: action.item.id, status: null };
    }
    case "errors": // action.errors = { fieldName: "message" }
      return { ...state, errors: action.errors, status: action.status || null };
    case "status":
      return { ...state, status: action.status };
    case "reset":
      return { ...initialForm(action.fields), status: action.status || null };
    default:
      return state;
  }
}

// ---------- helpers ----------

// Form values are strings; the API wants numbers, booleans, or "not sent".
function toBody(fields, values) {
  const body = {};
  for (const field of fields) {
    const value = values[field.name];
    if (field.type === "checkbox") {
      body[field.name] = value;
    } else if (field.type === "number" || (field.type === "select" && field.optionsFrom)) {
      body[field.name] = value === "" ? undefined : Number(value);
    } else {
      const text = value.trim();
      body[field.name] = text === "" && !field.required ? undefined : text;
    }
  }
  return body;
}

// The check in the browser: instant feedback, no round trip. The server still
// validates everything, because anyone can skip the page and call the API.
function checkFields(fields, body) {
  const errors = {};
  for (const field of fields) {
    if (field.type === "checkbox") continue;
    const value = body[field.name];
    if (value === undefined || value === "") {
      if (field.required) errors[field.name] = `${field.label} is required.`;
      continue;
    }
    if (field.type === "email" && !validateEmail(value)) {
      errors[field.name] = "Enter a valid email address.";
    }
    if (field.maxLength && String(value).length > field.maxLength) {
      errors[field.name] = `${field.label} must be at most ${field.maxLength} characters.`;
    }
    if (field.type === "number") {
      if (!Number.isFinite(value)) errors[field.name] = `${field.label} must be a number.`;
      else if (field.integer && !Number.isInteger(value)) errors[field.name] = `${field.label} must be a whole number.`;
      else if (value < field.min || value > field.max) errors[field.name] = `${field.label} must be between ${field.min} and ${field.max}.`;
    }
  }
  return errors;
}

// ---------- the component ----------

export default function Crud({
  endpoint,
  singular,
  plural,
  fields,
  columns = [],
  cards = false,
  renderCard,
  query = "",          // e.g. "?search=trench&category=jackets", built by the page
  emptyMessage,
  canEdit = true,      // false: no form and no Edit / Delete buttons (the user may not do it)
  lockedMessage,       // what to tell the user when canEdit is false
  refreshKey = 0,      // a page raises it when ANOTHER list this one depends on changed
  onChange,            // called after a create, edit or delete succeeded
}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);
  const [options, setOptions] = useState({}); // options[fieldName] = [{ value, label }]
  const [form, dispatch] = useReducer(formReducer, fields, initialForm);

  // --- the selects that hold ids of ANOTHER resource, filled from the API ---
  useEffect(() => {
    let cancelled = false;
    async function loadOptions() {
      for (const field of fields) {
        if (!field.optionsFrom) continue;
        try {
          const list = await apiRequest("GET", field.optionsFrom.endpoint);
          if (cancelled) return;
          setOptions((previous) => ({
            ...previous,
            [field.name]: list.map((item) => ({ value: String(item.id), label: field.optionsFrom.label(item) })),
          }));
        } catch (err) {
          if (!cancelled) dispatch({ type: "status", status: { kind: "error", text: `Could not load the list for ${field.label}: ${errorText(err)}` } });
        }
      }
    }
    loadOptions();
    return () => {
      cancelled = true;
    };
    // fields is rebuilt on every render of the page, so it is NOT a dependency:
    // the lists are reloaded when the page says so (refreshKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshKey]);

  // --- the list: loaded when the page opens, and again when the query (filters),
  //     refreshKey or reloadTick change ---
  useEffect(() => {
    let cancelled = false; // cleanup: ignore the answer of an outdated request
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const result = await apiRequest("GET", endpoint + query);
        if (!cancelled) setItems(result);
      } catch (err) {
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [endpoint, query, refreshKey, reloadTick]);

  // --- the options of a field: its fixed list, or the ids loaded above ---
  function optionsOf(field) {
    if (field.optionsFrom) return options[field.name] || [];
    return (field.options || []).map((value) => ({ value, label: value }));
  }

  function cellContent(column, item) {
    const value = item[column.key];
    if (column.lookup) {
      const field = fields.find((f) => f.name === column.lookup);
      const found = field && optionsOf(field).find((o) => o.value === String(value));
      return found ? found.label : `#${value}`;
    }
    if (typeof value === "boolean") return value ? "Yes" : "No";
    if (column.money) return `${value} €`;
    return String(value);
  }

  // --- submit: create or edit ---
  async function handleSubmit(event) {
    event.preventDefault(); // without this the browser would reload the page
    const body = toBody(fields, form.values);

    const problems = checkFields(fields, body);
    if (Object.keys(problems).length > 0) {
      dispatch({ type: "errors", errors: problems, status: { kind: "error", text: "Please fix the highlighted fields." } });
      return;
    }

    try {
      let text;
      if (form.editingId === null) {
        const created = await apiRequest("POST", endpoint, body);
        text = `The ${singular} was added (#${created.id}).`;
      } else {
        await apiRequest("PUT", `${endpoint}/${form.editingId}`, body);
        text = `The ${singular} #${form.editingId} was saved.`;
      }
      dispatch({ type: "reset", fields, status: { kind: "ok", text } });
      setReloadTick((n) => n + 1);
      if (onChange) onChange();
    } catch (err) {
      // A 400: show the server's messages next to the right fields
      const fieldErrors = {};
      for (const { field, message } of err.errors || []) fieldErrors[field] = message;
      const hasFieldErrors = Object.keys(fieldErrors).length > 0;
      dispatch({
        type: "errors",
        errors: fieldErrors,
        status: { kind: "error", text: hasFieldErrors ? "The server rejected the data." : errorMessage(err) },
      });
    }
  }

  // 401 and 403 get a clear text; the rest keeps the server's message
  function errorMessage(err) {
    if (err.status === 401) return "You need to log in to do that.";
    if (err.status === 403) return "Your account is not allowed to do that.";
    return err.message;
  }

  async function handleDelete(item) {
    if (!window.confirm(`Delete ${singular} #${item.id}?`)) return;
    try {
      await apiRequest("DELETE", `${endpoint}/${item.id}`);
      if (form.editingId === item.id) dispatch({ type: "reset", fields });
      dispatch({ type: "status", status: { kind: "ok", text: `The ${singular} #${item.id} was deleted.` } });
      if (onChange) onChange();
    } catch (err) {
      dispatch({ type: "status", status: { kind: "error", text: `Could not delete ${singular} #${item.id}: ${errorMessage(err)}` } });
    }
    setReloadTick((n) => n + 1);
  }

  function startEdit(item) {
    dispatch({ type: "edit", fields, item });
    // after React has drawn the form, bring it into view
    window.setTimeout(() => document.getElementById(`${endpoint.slice(1)}-form`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 0);
  }

  // --- drawing ---
  function actionButtons(item) {
    if (!canEdit) return null;
    return (
      <div className="row-actions">
        <button type="button" className="button-secondary" aria-label={`Edit ${singular} ${item.id}`} onClick={() => startEdit(item)}>
          Edit
        </button>
        <button type="button" className="button-secondary" aria-label={`Delete ${singular} ${item.id}`} onClick={() => handleDelete(item)}>
          Delete
        </button>
      </div>
    );
  }

  const listStatus = loading
    ? { kind: "info", text: `Loading ${plural}...` }
    : error
      ? { kind: "error", text: `Could not load the ${plural}: ${errorText(error)}. Is the server running (npm start)?` }
      : items.length === 0
        ? { kind: "info", text: emptyMessage || `No ${plural} yet.` }
        : { kind: "info", text: `${items.length} ${items.length === 1 ? singular : plural}.` };

  const showList = !loading && !error && items.length > 0;

  return (
    <div>
      <Status kind={listStatus.kind}>{listStatus.text}</Status>

      {showList && cards && (
        <div className="card-grid">
          {items.map((item) => (
            <Fragment key={item.id}>{renderCard(item, actionButtons(item))}</Fragment>
          ))}
        </div>
      )}

      {showList && !cards && (
        <div className="table-wrap">
          <table className="data-table">
            <caption>{`All ${plural}, with what each one holds.`}</caption>
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column.key} scope="col">{column.label}</th>
                ))}
                {canEdit && <th scope="col">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  {columns.map((column) => (
                    <td key={column.key}>{cellContent(column, item)}</td>
                  ))}
                  {canEdit && <td>{actionButtons(item)}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!canEdit && lockedMessage && <Status>{lockedMessage}</Status>}

      {canEdit && (
        <form id={`${endpoint.slice(1)}-form`} className="crud-form" noValidate onSubmit={handleSubmit}>
          <h3>{form.editingId === null ? `Add a ${singular}` : `Edit ${singular} #${form.editingId}`}</h3>

          {fields.map((field) => {
            const id = `${endpoint.slice(1)}-${field.name}`;
            const message = form.errors[field.name];
            const common = {
              id,
              name: field.name,
              "aria-invalid": message ? "true" : undefined,
            };
            return (
              <p key={field.name}>
                <label htmlFor={id}>{field.label}</label>
                {field.type === "select" ? (
                  <select {...common} value={form.values[field.name]} onChange={(e) => dispatch({ type: "change", name: field.name, value: e.target.value })}>
                    <option value="">Choose...</option>
                    {optionsOf(field).map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                ) : field.type === "checkbox" ? (
                  <input {...common} type="checkbox" checked={form.values[field.name]} onChange={(e) => dispatch({ type: "change", name: field.name, value: e.target.checked })} />
                ) : (
                  <input
                    {...common}
                    type={field.type}
                    value={form.values[field.name]}
                    maxLength={field.maxLength}
                    min={field.min}
                    max={field.max}
                    step={field.type === "number" && !field.integer ? "any" : undefined}
                    onChange={(e) => dispatch({ type: "change", name: field.name, value: e.target.value })}
                  />
                )}
                <span className="field-error">{message}</span>
              </p>
            );
          })}

          <Status kind={form.status?.kind}>{form.status?.text}</Status>

          <p className="row-actions">
            <button type="submit">{form.editingId === null ? `Add ${singular}` : "Save changes"}</button>
            {form.editingId !== null && (
              <button type="button" className="button-secondary" onClick={() => dispatch({ type: "reset", fields })}>
                Cancel
              </button>
            )}
          </p>
        </form>
      )}
    </div>
  );
}
