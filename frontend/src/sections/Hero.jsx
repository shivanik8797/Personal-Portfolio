import { Component, lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown, Github, Linkedin, FileText, Code2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { safeUrl } from '../data/portfolio';
const HeroScene = lazy(() => import('../three/HeroScene'));
function Fallback() { return <div className="hero-fallback">
    <div className="laptop-screen">
      <div className="window-top">
        <i />
        <i />
        <i />
        <span>WORKSPACE.JS</span>
      </div>
      <Code2 size={48} strokeWidth={1.1}/>
      <code>const ideas = build();</code>
      <div className="code-lines">
        <i />
        <i />
        <i />
      </div>
    </div>
    <div className="laptop-base"/>
  </div>; }
class SceneBoundary extends Component {
    state = { failed: false };
    static getDerivedStateFromError() { return { failed: true }; }
    render() { return this.state.failed ? <Fallback /> : this.props.children; }
}
export default function Hero() {
    const { profile } = usePortfolio();
    const [enable, setEnable] = useState(false);
    useEffect(() => { const media = matchMedia('(min-width: 850px) and (prefers-reduced-motion: no-preference)'); let id; const update = () => { clearTimeout(id); setEnable(false); if (media.matches && !navigator.connection?.saveData)
        id = setTimeout(() => setEnable(true), 650); }; update(); media.addEventListener('change', update); return () => { clearTimeout(id); media.removeEventListener('change', update); }; }, []);
    const names = profile.name.split(' ');
    const first = names.shift();
    return <section id="home" className="hero container">
    <div className="hero-copy">
      <p className="eyebrow"><span className="status-dot"/> INDEPENDENT PORTFOLIO / {new Date().getFullYear()}</p>
      <h1>
        {first}
        <br />
        <span>{names.join(' ') || ' '}.</span>
      </h1>
      <h2>
        {profile.headline}
      </h2>
      <p className="lede">
        {profile.bio}
      </p>
      <div className="button-row">
        <Link to="/#projects" className="button primary">Explore my work <ArrowUpRight size={19}/></Link>
        <Link to="/resume" className="button secondary"><FileText size={17}/> Resume</Link>
      </div>
      <div className="hero-social">
        <a href={safeUrl(profile.githubUrl)} target="_blank" rel="noreferrer"><Github size={19}/> GitHub</a>
        {safeUrl(profile.linkedinUrl) && <a href={safeUrl(profile.linkedinUrl)} target="_blank" rel="noreferrer"><Linkedin size={19}/> LinkedIn</a>}
      </div>
    </div>
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-orbit orbit-one"/>
      <div className="hero-orbit orbit-two"/>
      <span className="scene-label">FIG 01 / THE WORKSPACE</span>
      <span className="scene-coordinate">BUILD / EXPLORE / ITERATE</span>
      {enable ? <SceneBoundary>
        <Suspense fallback={<Fallback />}>
          <HeroScene fallback={<Fallback />}/>
        </Suspense>
      </SceneBoundary> : <Fallback />}
    </div>
    <Link className="hero-scroll" to="/#about"><ArrowDown size={15}/> Scroll to explore</Link>
  </section>;
}
