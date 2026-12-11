export default function Loader({ label = 'Loading' }) {
  return <div role="status" className="loader"><span className="spinner" aria-hidden="true" />{label}…</div>;
}
