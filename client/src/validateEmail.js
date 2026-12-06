// client/src/validateEmail.js - the validator of Session 8 (exercises.js), as a module.
export function validateEmail(email) {
  if (email.includes(" ")) return false;
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [user, domain] = parts;
  if (user.length === 0) return false;
  const dot = domain.lastIndexOf(".");
  return dot > 0 && dot < domain.length - 1;
}
