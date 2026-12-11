import { createContext, useContext, useEffect, useState } from 'react';
import { api, githubProjects } from '../services/api';
import { defaultProfile, emptyPortfolio, fallbackProjects } from '../data/portfolio';
const Context = createContext(null);
export function PortfolioProvider({ children }) {
  const [data, setData] = useState(emptyPortfolio);
  const [status, setStatus] = useState('loading');
  const [repos, setRepos] = useState([]);
  const [repoStatus, setRepoStatus] = useState('loading');
  useEffect(() => {
    let active = true;
    const refresh = () => api('/portfolio').then(result => {
      if (!active)
        return;
      setData({ ...emptyPortfolio, ...Object.fromEntries(['projects', 'skills', 'experience', 'education', 'certificates'].map(key => [key, Array.isArray(result?.[key]) ? result[key] : emptyPortfolio[key]])), profile: { ...defaultProfile, ...result?.profile } });
      setStatus('ready');
    }).catch(() => {
      if (active)
        setStatus('offline');
    });
    refresh();
    window.addEventListener('portfolio-content-changed', refresh);
    githubProjects().then(items => {
      if (active) {
        setRepos(items);
        setRepoStatus('ready');
      }
    }).catch(() => {
      if (active)
        setRepoStatus('offline');
    });
    return () => {
      active = false;
      window.removeEventListener('portfolio-content-changed', refresh);
    };
  }, []);
  const projects = [...(data.projects || fallbackProjects)].sort((a, b) => (Number(a.displayOrder) || 9999) - (Number(b.displayOrder) || 9999));
  return <Context.Provider value={{ ...data, projects, status, repos, repoStatus }}>
    {children}
  </Context.Provider>;
}
export const usePortfolio = () => useContext(Context);
