import { ArrowUpRight, Github, Layers3, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { usePortfolio } from '../context/PortfolioContext';
import { safeUrl } from '../data/portfolio';
export default function About() { const { profile } = usePortfolio(); return <section className="container section" id="about">
    <SectionHeading number="01" label="ABOUT" title="Curiosity meets code." description="A little about the person behind the projects."/>
    <div className="about-grid">
      <article className="panel portrait">
        {safeUrl(profile.photoUrl) ? <img src={safeUrl(profile.photoUrl)} alt={profile.name} loading="lazy"/> : <div className="portrait-mark">
          <span>SK.</span>
          <small>PERSONAL BRAND</small>
        </div>}
        <div className="portrait-caption"><UserRound size={17}/> {profile.name}</div>
      </article>
      <article className="panel about-story">
        <span className="eyebrow">THE PERSON</span>
        <h3>Building with purpose.</h3>
        <p>
          {profile.bio}
        </p>
        <Link to="/#contact" className="inline-link">Let's connect <ArrowUpRight size={16}/></Link>
      </article>
      <div className="about-side">
        <article className="panel mini-panel">
          <Github size={22}/>
          <h3>Open work</h3>
          <a href={safeUrl(profile.githubUrl)} target="_blank" rel="noreferrer" className="inline-link">GitHub profile <ArrowUpRight size={15}/></a>
        </article>
        <article className="panel mini-panel">
          <Layers3 size={22}/>
          <h3>Project-first</h3>
          <Link to="/projects" className="inline-link">See the work <ArrowUpRight size={15}/></Link>
        </article>
      </div>
    </div>
  </section>; }
