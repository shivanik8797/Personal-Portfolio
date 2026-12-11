import { Code2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { usePortfolio } from '../context/PortfolioContext';
export default function Skills() { const { skills, repos, repoStatus } = usePortfolio(); const languages = [...new Set(repos.map(r => r.category).filter(x => x !== 'Other'))]; const items = skills.length ? skills : languages.map(name => ({ name, category: 'Languages in public repositories' })); const groups = Object.groupBy ? Object.groupBy(items, s => s.category || 'Other') : items.reduce((g, s) => { (g[s.category || 'Other'] ??= []).push(s); return g; }, {}); return <section id="skills" className="section container">
    <SectionHeading number="02" label="TOOLKIT" title="Tools for the work." description="Technologies and languages, grouped by their role."/>
    {items.length ? <div className="skills-grid">
      {Object.entries(groups).map(([category, values]) => <article className="panel skill-group" key={category}>
        <h3>
          {category}
        </h3>
        <div className="skill-items">
          {values.map((s, i) => <div key={s.id || i}>
            <Code2 size={18}/>
            <span>
              {s.name}
            </span>
          </div>)}
        </div>
      </article>)}
    </div> : <p className="empty-state">
      {repoStatus === 'loading' ? 'Reading public repository languages…' : 'Verified skills will appear here when available.'}
    </p>}
  </section>; }
