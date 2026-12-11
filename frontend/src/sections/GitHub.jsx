import { Github as GithubIcon, ArrowUpRight, Star, GitFork } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { usePortfolio } from '../context/PortfolioContext';
import { githubUser, githubUrl, safeUrl } from '../data/portfolio';
export default function GitHub() {
  const { repos, repoStatus } = usePortfolio();
  return <section className="container section" id="github">
    <SectionHeading number="07" label="OPEN SOURCE" title="Work in the open." />
    <div className="panel github-panel">
      <div>
        <GithubIcon size={38} strokeWidth={1.3} />
        <h3>@{githubUser}</h3>
        <p className="lede">Explore public repositories and recent updates directly on GitHub.</p>
        <a className="button secondary" href={githubUrl} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={16} /></a>
      </div>
      <div>
        {repoStatus === 'ready' ? <>
          <div className="stat-row">
            <div>
              <strong>
                {repos.length}
              </strong>
              <span>Public non-fork repos fetched</span>
            </div>
            <div>
              <strong>
                {repos.reduce((sum, r) => sum + r.stars, 0)}
              </strong>
              <span>Stars across fetched repos</span>
            </div>
          </div>
          <div className="repo-list">
            {[...repos].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 3).map(r => <a key={r.id} href={safeUrl(r.githubUrl)} target="_blank" rel="noreferrer"><GitFork size={15} /><span>
              {r.title}
            </span><Star size={13} /> {r.stars}<ArrowUpRight size={14} /></a>)}
          </div>
        </> : <p className="muted">
          {repoStatus === 'loading' ? 'Loading live repository data…' : 'Live GitHub data is unavailable. Visit the profile for current information.'}
        </p>}
        <a className="inline-link" href={`${githubUrl}?tab=overview`} target="_blank" rel="noreferrer">View contribution activity on GitHub <ArrowUpRight size={15} /></a>
      </div>
    </div>
  </section>;
}
