import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Loader from '../components/Loader';
export default function Messages() {
  const { token } = useAuth();
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setRows(await api('/admin/messages', { token }));
    }
    catch (e) {
      setError(e.message);
    }
    finally {
      setLoading(false);
    }
  }, [token]);
  useEffect(() => {
    load();
  }, [load]);
  async function read(row) {
    setSelected(row);
    if (!row.read) {
      try {
        await api(`/admin/messages/${encodeURIComponent(row.id)}`, { method: 'PATCH', token, body: { read: true } });
        setRows(old => old.map(r => r.id === row.id ? { ...r, read: true } : r));
      }
      catch (e) {
        setError(e.message);
      }
    }
  }
  async function remove(row) {
    if (!window.confirm('Delete this message?'))
      return;
    try {
      await api(`/admin/messages/${encodeURIComponent(row.id)}`, { method: 'DELETE', token });
      setSelected(null);
      await load();
    }
    catch (e) {
      setError(e.message);
    }
  }
  return <>
    <p className="eyebrow">INBOX</p>
    <h1>Messages.</h1>
    {error && <p className="form-status error" role="alert">
      {error}
    </p>}
    {loading ? <Loader /> : <div className="inbox-grid">
      <div className="panel inbox-list">
        {rows.map(row => <button

          key={row.id}

          className={selected?.id === row.id ? 'selected' : ''}

          onClick={() => read(row)}

        >
          <strong>
            {!row.read && '● '}
            {row.subject}
          </strong>
          <span>{row.name} · {row.email}</span>
        </button>)}
        {!rows.length && <p className="empty-state">No messages.</p>}
      </div>
      <article className="panel inbox-detail">
        {selected ? <>
          <h2>
            {selected.subject}
          </h2>
          <p className="muted">{selected.name} · {selected.email}</p>
          <p className="message-content">
            {selected.message}
          </p>
          <button className="button secondary danger" onClick={() => remove(selected)}>Delete message</button>
        </> : <p className="muted">Select a message to read it.</p>}
      </article>
    </div>}
  </>;
}
