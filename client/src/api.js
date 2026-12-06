// client/src/api.js - the ONE place in the React app that calls fetch().
// Same idea as public/js/api.js in Practice 1, plus the JWT: if there is a
// token, it travels in the Authorization header of every request.

const TOKEN_KEY = "japs-token";

// Where the token lives: localStorage (see "Authentication" in the README for
// the trade-off against a cookie).
export function getToken() {
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token) {
  try {
    if (token) window.localStorage.setItem(TOKEN_KEY, token);
    else window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* storage not available: the user will have to log in again after a reload */
  }
}

// apiRequest("GET", "/garments")              -> parsed JSON
// apiRequest("POST", "/garments", { ... })    -> the created item
// apiRequest("DELETE", "/garments/3")         -> null (a 204 has no body)
// fetch() does NOT throw on 404 or 500, so we check response.ok ourselves and
// throw an Error that carries .status and .errors ([{ field, message }]).
export async function apiRequest(method, path, body) {
  const headers = {};
  const options = { method, headers };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch("/api" + path, options);
  if (response.status === 204) return null;

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || `Request failed with ${response.status}`);
    error.status = response.status;
    error.errors = data.errors || [];
    throw error;
  }
  return data;
}

// The text to show when a request failed: the server's own messages for a 400,
// or the error message for anything else.
export function errorText(error) {
  if (error.errors && error.errors.length > 0) {
    return error.errors.map((e) => e.message).join(". ");
  }
  return error.message;
}
