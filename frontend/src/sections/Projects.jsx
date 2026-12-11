import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import Loader from '../components/Loader';
import { safeUrl, githubUrl } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
export default function Projects() {
  const { projects, status, repoStatus, profile } = usePortfolio();
  return <section className="container section" id="projects">
    <div className="section-top">
      <SectionHeading

        number="01"

        label="SELECTED WORK"

        title="Work that speaks."

        description="From intelligent retail to invoicing, marketplaces and social impact: explore the products, the engineering, and my role in each."

      />
      <Link className="button secondary" to="/projects">All projects <ArrowUpRight size={17} /></Link>
    </div>
    {projects.length ? <div className="project-grid cinematic-projects">
      {projects.slice(0, 6).map((project, index) => <ProjectCard key={project.id || project.slug} project={project} index={index} />)}
    </div> : status === 'loading' || repoStatus === 'loading' ? <Loader label="Loading projects" /> : <div className="empty-state">Live project details are temporarily unavailable. <a href={safeUrl(profile.githubUrl) || githubUrl} target="_blank" rel="noreferrer">Explore GitHub ↗</a></div>}
  </section>;
}
