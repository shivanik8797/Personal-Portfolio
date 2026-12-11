import { Link } from 'react-router-dom';
import { Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { safeUrl } from '../data/portfolio';
import { useState } from 'react';
export default function Footer() {
  const { profile } = usePortfolio();
  const [opt, setOpt] = useState(() => localStorage.getItem('portfolio-analytics') === 'yes');
  return <footer className="footer container">
    <div>
      <Link to="/#home" className="brand">SK<span>.</span></Link>
      <p>© {new Date().getFullYear()} {profile.name}</p>
    </div>
    <div className="footer-links">
      <a href={safeUrl(profile.githubUrl)} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
      {safeUrl(profile.linkedinUrl) && <a href={safeUrl(profile.linkedinUrl)} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>}
      <Link to="/admin/login">Admin <ArrowUpRight size={14} /></Link>
      <button

        className="text-button"

        onClick={() => {
          localStorage.setItem('portfolio-analytics', opt ? 'no' : 'yes');
          setOpt(!opt);
        }}

      >Analytics: {opt ? 'on' : 'off'}</button>
    </div>
  </footer>;
}
