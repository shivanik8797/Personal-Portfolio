import { Link } from 'react-router-dom';
import { Activity, ArrowUpRight, Boxes, Code2, Github, ReceiptText, ShieldAlert, ShoppingBag, Sprout } from 'lucide-react';
import { safeUrl } from '../data/portfolio';

const identity = {
  smartstock: { tone: 'emerald', Icon: Boxes },
  'bill-buddy': { tone: 'copper', Icon: ReceiptText },
  'artisan-ai': { tone: 'sand', Icon: ShoppingBag },
  'crisis-connect': { tone: 'blue', Icon: ShieldAlert },
  agrinexus: { tone: 'olive', Icon: Sprout },
  'glitchlens-ai': { tone: 'violet', Icon: Activity },
};

export default function ProjectCard({ project, index = 0 }) {
  const url = safeUrl(project.imageUrl);
  const github = safeUrl(project.githubUrl);
  const live = safeUrl(project.liveUrl);
  const slug = project.slug || String(project.id);
  const { tone, Icon } = identity[slug] || { tone: 'violet', Icon: Code2 };
  const number = String(index + 1).padStart(2, '0');
  const detail = `/projects/${encodeURIComponent(slug)}`;
  return (
    <article className={`project-card panel project-identity-${tone}`}>
      <Link
        className={`project-art product-stage ${slug === 'bill-buddy' ? 'project-art-portrait' : ''}`}
        to={detail}
        aria-label={`Read about ${project.title}`}
      >
        <div className="stage-top"><span><Icon size={15} /> {project.title}</span><span>PROJECT / {number}</span></div>
        {url ? (
          <div className="product-frame">
            <img src={url} alt={`${project.title} application screenshot`} loading="lazy" decoding="async" />
          </div>
        ) : (
          <div className="concept-art" aria-hidden="true">
            <div className="concept-orbit" />
            <div className="concept-icon"><Icon size={62} strokeWidth={1.1} /></div>
            <strong>{project.title}</strong>
            <span>PROJECT OVERVIEW · CONCEPT GRAPHIC</span>
          </div>
        )}
        <div className="stage-bottom"><span>{url ? 'ACTUAL PRODUCT INTERFACE' : 'TECHNICAL PROJECT'}</span><ArrowUpRight size={19} /></div>
      </Link>
      <div className="project-body">
        <div className="project-meta"><span>{project.category || 'Software'}</span>{project.ownership && <span>{project.ownership}</span>}</div>
        <h3><Link to={detail}>{project.title}</Link></h3>
        <p>{project.description}</p>
        <div className="tags">{(project.technologies || []).slice(0, 6).map(t => <span key={t}>{t}</span>)}</div>
        <div className="project-links">
          <Link to={detail} className="case-link">Case study <ArrowUpRight size={16} /></Link>
          {live && <a href={live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}
          {github && <a href={github} target="_blank" rel="noreferrer" aria-label={`${project.title} source code`}><Github size={18} /> Code</a>}
        </div>
      </div>
    </article>
  );
}
