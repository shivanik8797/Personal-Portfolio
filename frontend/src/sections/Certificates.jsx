import { useState } from 'react';
import { Award, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { usePortfolio } from '../context/PortfolioContext';
import { safeUrl } from '../data/portfolio';
export default function Certificates() { const { certificates } = usePortfolio(); const [filter, setFilter] = useState('All'); const issuers = ['All', ...new Set(certificates.map(c => c.issuer).filter(Boolean))]; const filtered = certificates.filter(c => filter === 'All' || c.issuer === filter); return <section id="certificates" className="container section">
    <SectionHeading number="06" label="CREDENTIALS" title="Milestones worth keeping."/>
    {certificates.length ? <>
      <div className="filters">
        {issuers.map(s => <button key={s} aria-pressed={filter === s} onClick={() => setFilter(s)}>
          {s}
        </button>)}
      </div>
      <div className="certificate-grid">
        {filtered.map((c, i) => <article className="panel certificate" key={c.id || i}>
          {safeUrl(c.imageUrl) ? <img loading="lazy" src={safeUrl(c.imageUrl)} alt={c.title}/> : <Award size={36} strokeWidth={1.3}/>}
          <h3>
            {c.title}
          </h3>
          <p>{c.issuer} {c.date && `· ${c.date}`}</p>
          {safeUrl(c.credentialUrl) && <a className="inline-link" href={safeUrl(c.credentialUrl)} target="_blank" rel="noreferrer">Verify credential <ArrowUpRight size={15}/></a>}
        </article>)}
      </div>
    </> : <p className="empty-state">Verified certificates will appear here when added.</p>}
  </section>; }
