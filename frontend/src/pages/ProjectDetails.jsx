import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Github, Code2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { safeUrl } from '../data/portfolio';
import { track } from '../services/api';
import Loader from '../components/Loader';
import ProjectGallery from '../components/ProjectGallery';
export default function ProjectDetails() {
  const { slug } = useParams();
  const { projects, status, repoStatus } = usePortfolio();
  const p = projects.find(p => String(p.slug || p.id) === slug);
  useEffect(() => {
    if (p)
      track('project_view', `/projects/${slug}`);
  }, [p?.id, slug]);
  if (!p)
    return <section className="container page">
      {status === 'loading' || repoStatus === 'loading' ? <Loader /> : <>
        <h1>Project unavailable.</h1>
        <Link className="button secondary" to="/projects">Back to projects</Link>
      </>}
    </section>;
  return <article className="container page detail-page">
    <Link className="inline-link" to="/projects"><ArrowLeft size={16} /> All projects</Link>
    <p className="eyebrow">CASE STUDY / {p.category || 'SOFTWARE'}{p.ownership && ` / ${p.ownership}`}</p>
    <h1>
      {p.title}
    </h1>
    <p className="lede">
      {p.description}
    </p>
    <div className="tags">
      {(p.technologies || []).map(t => <span key={t}>
        {t}
      </span>)}
    </div>
    <div className="button-row">
      {safeUrl(p.githubUrl) && <a className="button primary" href={safeUrl(p.githubUrl)} target="_blank" rel="noreferrer"><Github size={18} /> Source code <ArrowUpRight size={17} /></a>}
      {safeUrl(p.liveUrl) && <a className="button secondary" href={safeUrl(p.liveUrl)} target="_blank" rel="noreferrer">Live website <ArrowUpRight size={17} /></a>}
    </div>
    {safeUrl(p.imageUrl) ? <img className="detail-image" src={safeUrl(p.imageUrl)} alt={`${p.title} screenshot`} /> : <div className="detail-placeholder panel">
      <Code2 size={56} strokeWidth={1} />
      <span>
        {p.title}
      </span>
      <small>PROJECT OVERVIEW</small>
    </div>}
    <ProjectGallery project={p} />
    <div className="case-grid">
      {[['Problem', p.problem], ['Solution', p.solution], ['My contribution', p.contribution], ['Architecture', p.architecture], ['Outcome', p.outcome]].filter(([, v]) => v).map(([label, value]) => <section key={label} className="panel case-block">
        <h2>
          {label}
        </h2>
        <p>
          {value}
        </p>
      </section>)}
    </div>
    {!p.problem && !p.solution && !p.contribution && <p className="empty-state">For implementation details, explore the repository documentation. A detailed case study will be added when verified.</p>}
  </article>;
}
