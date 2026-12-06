// client/src/hooks/useDebounce.js - a custom hook: returns `value` only after it
// has stopped changing for `delay` ms. The search box uses it so the server is
// asked once when you stop typing, not once per key (Practice 1 did this with a timer).
import { useEffect, useState } from "react";

export default function useDebounce(value, delay = 250) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(timer); // typing again cancels the pending update
  }, [value, delay]);
  return debounced;
}
