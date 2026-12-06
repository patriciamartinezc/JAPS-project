// client/src/hooks/useFetch.js - a custom hook: GET a path and track loading / error.
// Used wherever a page only READS data (lists of fixed values, /stats, the "New in" card).
import { useCallback, useEffect, useRef, useState } from "react";
import { apiRequest } from "../api.js";

export default function useFetch(path) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Counts the requests: if a slow old answer arrives after a newer request
  // was sent, it is ignored (otherwise it could overwrite the newer data).
  const latest = useRef(0);

  const load = useCallback(async () => {
    const mine = ++latest.current;
    setLoading(true);
    setError(null);
    try {
      const result = await apiRequest("GET", path);
      if (mine === latest.current) setData(result);
    } catch (err) {
      if (mine === latest.current) setError(err);
    } finally {
      if (mine === latest.current) setLoading(false);
    }
  }, [path]);

  // runs on mount and again whenever `path` changes (e.g. a filter in the query string)
  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load };
}
