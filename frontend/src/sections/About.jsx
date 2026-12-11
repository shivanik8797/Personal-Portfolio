import { ArrowUpRight, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { usePortfolio } from '../context/PortfolioContext';
import { safeUrl } from '../data/portfolio';

export default function About() {
  const { profile, education } = usePortfolio();
  const degree = education[0];
  return (
    <section className="container section" id="about">
      <SectionHeading number="02" label="BEHIND THE WORK" title="Curiosity meets code." />
      <div className="editorial-about">
        <figure className="about-photo">
          {safeUrl(profile.photoUrl) ? <img src={safeUrl(profile.photoUrl)} alt={profile.name} loading="lazy" /> : <span className="portrait-initials">SK.</span>}
          <figcaption>{profile.name.toUpperCase()} <span> / DEVELOPER</span></figcaption>
        </figure>
        <div className="editorial-story">
          <span className="eyebrow accent">01 / MY APPROACH</span>
          <h3>Building with purpose.<br />Learning without limits.</h3>
          <p>{profile.about || profile.bio}</p>
          <div className="about-facts">
            {degree && <div><GraduationCap size={22} /><strong>{degree.title}</strong><span>{degree.organization || degree.institution}</span></div>}
            <div><Sparkles size={22} /><strong>AI & full-stack</strong><span>Intelligent applications and thoughtful interfaces</span></div>
            {profile.location && <div><MapPin size={22} /><strong>{profile.location}</strong><span>Open to collaboration</span></div>}
          </div>
          <Link to="/#contact" className="inline-link">Let’s connect <ArrowUpRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}
