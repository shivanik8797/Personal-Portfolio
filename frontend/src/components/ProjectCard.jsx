import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Code2 } from 'lucide-react';
import { safeUrl } from '../data/portfolio';
export default function ProjectCard({ project, index = 0 }) {
    const url = safeUrl(project.imageUrl);
    const github = safeUrl(project.githubUrl);
    const slug = project.slug || String(project.id);
    return <article className={`project-card panel project-tone-${index % 4}`}><Link className="project-art" to={`/projects/${encodeURIComponent(slug)}`} aria-label={`Read about ${project.title}`}>
    {url ? <img src={url} alt={`${project.title} screenshot`} loading="lazy" width="640" height="360"/> : <div className="project-graphic" aria-hidden="true">
        <div className="graphic-grid"/>
        <div className="graphic-window">
          <div className="window-top">
            <i />
            <i />
            <i />
            <span>REPOSITORY / {String(index + 1).padStart(2, '0')}</span>
          </div>
          <Code2 size={40} strokeWidth={1.1}/>
          <strong>
            {project.title}
          </strong>
          <small>SOURCE CODE</small>
        </div>
      </div>}
    <span className="project-index">/{String(index + 1).padStart(2, '0')}</span></Link>
    <div className="project-body">
      <div className="project-meta">
        <span>
          {project.category || 'Software'}
        </span>
        {project.featured && <span>Selected work</span>}
      </div>
      <h3>
        <Link to={`/projects/${encodeURIComponent(slug)}`}>
          {project.title}
        </Link>
      </h3>
      <p>
        {project.description}
      </p>
      <div className="tags">
        {(project.technologies || []).slice(0, 6).map(t => <span key={t}>
          {t}
        </span>)}
      </div>
      <div className="project-links">
        <Link to={`/projects/${encodeURIComponent(slug)}`}>View project <ArrowUpRight size={16}/></Link>
        {github && <a href={github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
          <Github size={18}/>
        </a>}
      </div>
    </div></article>;
}
