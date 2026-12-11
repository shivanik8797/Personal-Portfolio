import { useState } from 'react';
import { ArrowUpRight, Send, Github, Mail, Linkedin } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { api } from '../services/api';
import { safeUrl, githubUrl } from '../data/portfolio';
const initial = { name: '', email: '', subject: '', message: '', website: '' };
export default function Contact() {
  const { profile } = usePortfolio();
  const [form, setForm] = useState(initial);
  const [state, setState] = useState({ type: '', text: '' });
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    setState({ type: 'busy', text: 'Sending…' });
    try {
      if (form.website)
        throw new Error('Unable to submit');
      await api('/contact', { method: 'POST', body: { name: form.name.trim(), email: form.email.trim(), subject: form.subject.trim(), message: form.message.trim() } });
      setForm(initial);
      setState({ type: 'success', text: 'Your message has been received.' });
    }
    catch (error) {
      setState({ type: 'error', text: 'Message not sent. The contact service may be unavailable; please try again or use LinkedIn.' });
    }
  }
  return <section id="contact" className="section container">
    <div className="contact-grid">
      <div>
        <p className="eyebrow">08 / GET IN TOUCH</p>
        <h2>Let's build<br /><span className="accent">something.</span></h2>
        <p className="lede">{profile.availability || "Have a project, an opportunity or a question? I'd like to hear from you."}</p>
        {profile.location && <p className="muted">Based in {profile.location}</p>}
        <div className="contact-links">
          {profile.email && <a href={`mailto:${profile.email}`}>
            <Mail size={19} />
            {profile.email}
          </a>}
          <a href={safeUrl(profile.githubUrl) || githubUrl} target="_blank" rel="noreferrer"><Github size={19} /> GitHub <ArrowUpRight size={16} /></a>
          {safeUrl(profile.linkedinUrl) && <a href={safeUrl(profile.linkedinUrl)} target="_blank" rel="noreferrer"><Linkedin size={19} /> LinkedIn <ArrowUpRight size={16} /></a>}
        </div>
      </div>
      <form className="panel contact-form" onSubmit={submit}>
        <div className="form-grid">
          <label>Name<input

            required

            name="name"

            maxLength={100}

            autoComplete="name"

            value={form.name}

            onChange={update}

            placeholder="Your name"

          /></label>
          <label>Email<input

            required

            name="email"

            type="email"

            maxLength={254}

            autoComplete="email"

            value={form.email}

            onChange={update}

            placeholder="you@example.com"

          /></label>
        </div>
        <label>Subject<input

          name="subject"

          required

          maxLength={150}

          value={form.subject}

          onChange={update}

          placeholder="What are you working on?"

        /></label>
        <label>Message<textarea

          name="message"

          required

          minLength={10}

          maxLength={3000}

          rows={5}

          value={form.message}

          onChange={update}

          placeholder="Tell me a little about it…"

        /></label>
        <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} /></label>
        <button className="button primary" disabled={state.type === 'busy'} type="submit">{state.type === 'busy' ? 'Sending…' : 'Send message'} <Send size={17} /></button>
        <p className={`form-status ${state.type}`} role="status">
          {state.text}
        </p>
        <small className="muted">Your name, email and message are sent to the portfolio owner when the service is connected.</small>
      </form>
    </div>
  </section>;
}
