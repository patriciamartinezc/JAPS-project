// client/src/components/Status.jsx - a message with role="status" (screen readers read it out).
// kind: "info" | "ok" | "error"; styles.css colours each one. Empty = nothing drawn.
export default function Status({ kind = "info", children }) {
  if (!children) return <p role="status" />;
  return (
    <p role="status" className={`status status-${kind}`}>
      {children}
    </p>
  );
}
