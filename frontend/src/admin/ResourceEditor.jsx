import { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Loader from '../components/Loader';
export default function ResourceEditor({ title, resource, fields, labelKey = 'title' }) {
  const { token } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [draft, setDraft] = useState(null);
  const [busy, setBusy] = useState(false);
  const path = `/admin/${resource}`;
  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await api(path, { token });
      if (!Array.isArray(result))
        throw new Error('Expected a list from the server');
      setRows(result);
    }
    catch (e) {
      setError(e.message);
    }
    finally {
      setLoading(false);
    }
  }, [path, token]);
  useEffect(() => {
    setDraft(null);
    setNotice('');
    load();
  }, [load]);
  function edit(row) {
    const next = { id: row?.id };
    for (const f of fields) {
      const v = row?.[f.key];
      next[f.key] = f.type === 'checkbox' ? Boolean(v) : Array.isArray(v) ? v.join(', ') : v ?? '';
    }
    setDraft(next);
    setError('');
    setNotice('');
  }
  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const body = Object.fromEntries(fields.map(f => [f.key, f.type === 'array' ? draft[f.key].split(',').map(x => x.trim()).filter(Boolean) : f.type === 'checkbox' ? draft[f.key] : String(draft[f.key]).trim()]));
      await api(draft.id ? `${path}/${encodeURIComponent(draft.id)}` : path, { method: draft.id ? 'PATCH' : 'POST', token, body });
      setDraft(null);
      setNotice('Saved successfully.');
      await load();
    }
    catch (e) {
      setError(e.message);
    }
    finally {
      setBusy(false);
    }
  }
  async function remove(row) {
    if (!window.confirm(`Delete ${row[labelKey] || 'this item'}?`))
      return;
    setBusy(true);
    setError('');
    try {
      await api(`${path}/${encodeURIComponent(row.id)}`, { method: 'DELETE', token });
      setNotice('Deleted.');
      await load();
    }
    catch (e) {
      setError(e.message);
    }
    finally {
      setBusy(false);
    }
  }
  return <>
    <div className="admin-heading">
      <div>
        <p className="eyebrow">CONTENT MANAGEMENT</p>
        <h1>{title}.</h1>
      </div>
      <button className="button primary" disabled={busy} onClick={() => edit()}><Plus size={18} /> Add new</button>
    </div>
    {error && <p role="alert" className="form-status error">
      {error}
    </p>}
    {notice && <p role="status" className="form-status success">
      {notice}
    </p>}
    {draft && <form className="panel editor-form" onSubmit={save}>
      <div className="admin-heading">
        <h2>
          {draft.id ? 'Edit item' : 'New item'}
        </h2>
        <button

          type="button"

          className="icon-button"

          aria-label="Close editor"

          onClick={() => setDraft(null)}

        >
          <X />
        </button>
      </div>
      <div className="form-grid">
        {fields.map(f => <label key={f.key} className={f.type === 'textarea' ? 'full-field' : ''}>
          {f.label}
          {f.type === 'textarea' ? <textarea

            rows={4}

            required={f.required}

            value={draft[f.key]}

            onChange={e => setDraft({ ...draft, [f.key]: e.target.value })}

          /> : f.type === 'checkbox' ? <input

            type="checkbox"

            checked={draft[f.key]}

            onChange={e => setDraft({ ...draft, [f.key]: e.target.checked })}

          /> : <input

            type={f.type === 'email' ? 'email' : 'text'}

            required={f.required}

            value={draft[f.key]}

            onChange={e => setDraft({ ...draft, [f.key]: e.target.value })}

            placeholder={f.type === 'array' ? 'Comma-separated values' : undefined}

          />}
        </label>)}
      </div>
      <button className="button primary" disabled={busy}>
        {busy ? 'Saving…' : 'Save changes'}
      </button>
    </form>}
    {loading ? <Loader /> : <div className="panel table-wrap">
      <table>
        <thead>
          <tr>
            <th>
              {labelKey === 'name' ? 'Name' : 'Title'}
            </th>
            <th>Details</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => <tr key={row.id}>
            <td>
              {row[labelKey]}
            </td>
            <td>
              {row.category || row.issuer || row.organization || row.institution || '—'}
            </td>
            <td>
              <div className="table-actions">
                <button className="icon-button" onClick={() => edit(row)} aria-label={`Edit ${row[labelKey]}`}>
                  <Pencil size={17} />
                </button>
                <button

                  className="icon-button danger"

                  disabled={busy}

                  onClick={() => remove(row)}

                  aria-label={`Delete ${row[labelKey]}`}

                >
                  <Trash2 size={17} />
                </button>
              </div>
            </td>
          </tr>)}
        </tbody>
      </table>
      {!rows.length && <p className="empty-state">No items to display.</p>}
    </div>}
  </>;
}
