import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Command } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
const links = [['Home', 'home'], ['Work', 'projects'], ['About', 'about'], ['Journey', 'experience'], ['Contact', 'contact']];
export default function Navbar({ onCommand }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);
  useEffect(() => {
    if (location.pathname !== '/')
      return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries)
        if (entry.isIntersecting)
          setActive(entry.target.id);
    }, { rootMargin: '-20% 0px -55% 0px' });
    for (const [, id] of links) {
      const element = document.getElementById(id);
      if (element)
        observer.observe(element);
    }
    return () => observer.disconnect();
  }, [location.pathname]);
  return <header className="nav-wrap">
    <nav className="nav glass" aria-label="Main navigation">
      <Link className="brand" to="/#home" aria-label="Shivani Kumari home">SK<span>.</span></Link>
      <div id="main-menu" className={`nav-links ${open ? 'is-open' : ''}`}>
        {links.map(([label, id]) => <Link

          key={id}

          to={`/#${id}`}

          aria-current={location.pathname === '/' && active === id ? 'location' : undefined}

          onClick={() => setOpen(false)}

        >
          {label}
        </Link>)}
      </div>
      <div className="nav-tools">
        <button

          className="icon-button command-trigger"

          onClick={onCommand}

          aria-label="Open quick navigation"

        >
          <Command size={18} />
        </button>
        <ThemeToggle />
        <Link className="nav-resume" to="/resume">Resume <span aria-hidden="true">↗</span></Link>
        <button

          className="icon-button mobile-menu"

          aria-expanded={open}

          aria-controls="main-menu"

          aria-label={open ? 'Close menu' : 'Open menu'}

          onClick={() => setOpen(!open)}

        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  </header>;
}
