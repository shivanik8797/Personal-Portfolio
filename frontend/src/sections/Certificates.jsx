import { useRef, useState } from 'react';
import { Award, ArrowUpRight, Search, X } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { usePortfolio } from '../context/PortfolioContext';
import { safeUrl } from '../data/portfolio';
import './Certificates.css';

export default function Certificates() {
  const { certificates } = usePortfolio();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(null);
  const viewer = useRef(null);
  const types = ['All', ...new Set(certificates.map(c => c.type).filter(Boolean))];
  const filtered = certificates.filter(c =>
    (filter === 'All' || c.type === filter) &&
    [c.title, c.issuer, c.description].join(' ').toLowerCase().includes(query.trim().toLowerCase())
  );
  const visible = expanded ? filtered : filtered.slice(0, 6);

  function openCertificate(c) {
    setSelected(c);
    viewer.current?.showModal();
  }

  return (
    <section id="certificates" className="container section certificate-section">
      <SectionHeading number="06" label="CREDENTIALS" title="Milestones worth keeping." />
      <p className="credential-count" aria-live="polite">{certificates.length} certificates · {filtered.length} matching</p>
      <div className="credential-controls">
        <div className="filters" aria-label="Credential types">
          {types.map(type => (
            <button

              key={type}

              aria-pressed={filter === type}

              onClick={() => {
                setFilter(type);
                setExpanded(false);
              }}

            >{type}</button>
          ))}
        </div>
        <label className="credential-search">
          <Search size={18} aria-hidden="true" />
          <input

            type="search"

            aria-label="Search certificates"

            placeholder="Search certificates"

            value={query}

            onChange={e => {
              setQuery(e.target.value);
              setExpanded(false);
            }}

          />
        </label>
      </div>
      <div className="certificate-grid">
        {visible.map((c, i) => (
          <article className="panel certificate" key={c.id || i}>
            {safeUrl(c.imageUrl) ? (
              <button

                type="button"

                className="credential-preview"

                aria-label={`View ${c.title}`}

                onClick={() => openCertificate(c)}

              >
                <img loading="lazy" decoding="async" src={safeUrl(c.imageUrl)} alt={`${c.title} certificate`} />
              </button>
            ) : <Award size={36} strokeWidth={1.3} aria-hidden="true" />}
            <h3>{c.title}</h3>
            <p>{c.issuer}{c.date && ` · ${c.date}`}</p>
            {c.type && <p className="accent">{c.type}</p>}
            {c.description && <p>{c.description}</p>}
            {safeUrl(c.imageUrl) && <button className="inline-link credential-link" onClick={() => openCertificate(c)}>View certificate <ArrowUpRight size={15} /></button>}
            {safeUrl(c.credentialUrl) && <a className="inline-link" href={safeUrl(c.credentialUrl)} target="_blank" rel="noreferrer">Verify credential <ArrowUpRight size={15} /></a>}
          </article>
        ))}
      </div>
      {!filtered.length && <p className="empty-state">No matching certificates.</p>}
      {filtered.length > 6 && <div className="credential-more"><button className="credential-expand" onClick={() => setExpanded(v => !v)}>{expanded ? 'Show fewer certificates' : `View all ${filtered.length} certificates`}</button></div>}
      <dialog

        ref={viewer}

        className="credential-dialog"

        aria-labelledby="credential-view-title"

        onClose={() => setSelected(null)}

      >
        <div className="credential-dialog-header">
          <h3 id="credential-view-title">{selected?.title || 'Certificate'}</h3>
          <button autoFocus aria-label="Close certificate" onClick={() => viewer.current?.close()}><X size={22} /></button>
        </div>
        {selected && safeUrl(selected.imageUrl) && <img src={safeUrl(selected.imageUrl)} alt={`${selected.title} certificate`} />}
        {selected && <p>{selected.issuer}</p>}
      </dialog>
    </section>
  );
}
