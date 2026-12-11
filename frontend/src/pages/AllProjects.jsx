import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import Loader from '../components/Loader';
export default function AllProjects() {
  const { projects, status, repoStatus } = usePortfolio();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(projects.map(p => p.category).filter(Boolean))];
  const visible = projects.filter(p => (category === 'All' || p.category === category) && [p.title, p.description, ...(p.technologies || [])].join(' ').toLowerCase().includes(query.toLowerCase()));
  return <section className="container page">
    <Link className="inline-link" to="/#projects"><ArrowLeft size={16} /> Back home</Link>
    <SectionHeading

      number="WORK"

      label="INDEX"

      title="The project collection."

      description="Search and filter the full collection of published projects."

    />
    <div className="project-toolbar">
      <div className="search-box">
        <Search size={18} />
        <input

          aria-label="Search projects"

          value={query}

          onChange={e => setQuery(e.target.value)}

          placeholder="Search projects or technologies"

        />
      </div>
      <div className="filters">
        {categories.map(c => <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>
          {c}
        </button>)}
      </div>
    </div>
    {visible.length ? <div className="project-grid">
      {visible.map((p, i) => <ProjectCard key={p.id || p.slug} project={p} index={i} />)}
    </div> : status === 'loading' || repoStatus === 'loading' ? <Loader /> : <p className="empty-state">
      {projects.length ? 'No matching projects.' : 'No projects available right now.'}
    </p>}
  </section>;
}
