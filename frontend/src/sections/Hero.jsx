import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin, MapPin } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { safeUrl } from '../data/portfolio';

export default function Hero() {
  const { profile } = usePortfolio();

  const names = profile.name.trim().split(/\s+/);
  const first = names.shift();
  return (
    <section id="home" className="hero cinematic-hero container">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</p>
        <p className="hero-intro">Hello, I’m</p>
        <h1>{first}<br /><span>{names.join(' ')}.</span></h1>
        <h2>{profile.headline}</h2>
        <p className="lede">{profile.bio}</p>
        <div className="button-row">
          <Link to="/#projects" className="button primary">Explore my work <ArrowUpRight size={19} /></Link>
          <Link to="/resume" className="button secondary"><FileText size={17} /> Resume</Link>
        </div>
        <div className="hero-social">
          {safeUrl(profile.githubUrl) && <a href={safeUrl(profile.githubUrl)} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>}
          {safeUrl(profile.linkedinUrl) && <a href={safeUrl(profile.linkedinUrl)} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>}
          {profile.location && <span><MapPin size={16} /> {profile.location}</span>}
        </div>
      </div>
      <div className="hero-composition">
        <div className="hero-portrait-frame">
          <div className="portrait-orbit" aria-hidden="true" />
          {safeUrl(profile.photoUrl) ? (
            <img
              src={safeUrl(profile.photoUrl)}
              alt={profile.name}
              fetchPriority="high"
              width="760"
              height="1013"
            />
          ) : <div className="portrait-initials">SK.</div>}
          <div className="portrait-plate"><span>01 / THE DEVELOPER</span><span>INDIA · AI + WEB</span></div>
        </div>
        <div className="hero-side-label" aria-hidden="true">DESIGN / DEVELOP / ITERATE</div>
      </div>
      <Link className="hero-scroll" to="/#projects"><ArrowDown size={15} /> Explore selected work</Link>
    </section>
  );
}
