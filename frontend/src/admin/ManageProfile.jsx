import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Loader from '../components/Loader';
const fields = [['name', 'Full name'], ['headline', 'Headline'], ['bio', 'Short biography'], ['about', 'About me'], ['location', 'Public location'], ['availability', 'Availability'], ['email', 'Public email'], ['githubUrl', 'GitHub URL'], ['linkedinUrl', 'LinkedIn URL'], ['photoUrl', 'Photo URL or /images path'], ['resumeUrl', 'Resume URL or /resume path']];
export default function ManageProfile() {
  const { token } = useAuth();
  const [draft, setDraft] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api('/admin/profile', { token }).then(d => setDraft(Object.fromEntries(fields.map(([key]) => [key, d[key] ?? ''])))).catch(e => setError(e.message));
  }, [token]);
  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await api('/admin/profile', { method: 'PATCH', token, body: draft });
      setMessage('Saved. Refresh the public website to see the changes.');
    }
    catch (e) {
      setError(e.message);
    }
    finally {
      setBusy(false);
    }
  }
  return <>
    <p className="eyebrow">CONTENT MANAGEMENT</p>
    <h1>Profile.</h1>
    {error && <p role="alert" className="form-status error">
      {error}
    </p>}
    {message && <p role="status" className="form-status success">
      {message}
    </p>}
    {draft ? <form className="panel editor-form" onSubmit={save}>
      <div className="form-grid">
        {fields.map(([key, label]) => <label key={key} className={key === 'bio' ? 'full-field' : ''}>
          {label}
          {key === 'bio' ? <textarea

            rows={5}

            value={draft[key]}

            onChange={e => setDraft({ ...draft, [key]: e.target.value })}

          /> : <input

            required={key === 'name'}

            type={key === 'email' ? 'email' : 'text'}

            value={draft[key]}

            onChange={e => setDraft({ ...draft, [key]: e.target.value })}

          />}
        </label>)}
      </div>
      <button className="button primary" disabled={busy}>
        {busy ? 'Saving…' : 'Save profile'}
      </button>
    </form> : !error && <Loader />}
  </>;
}
