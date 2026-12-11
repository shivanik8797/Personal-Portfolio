import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderKanban, Eye, Mail, Download, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Loader from '../components/Loader';
export default function Dashboard() {
  const { token } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    api('/admin/dashboard', { token }).then(d => {
      if (active)
        setData(d);
    }).catch(e => {
      if (active)
        setError(e.message);
    });
    return () => {
      active = false;
    };
  }, [token]);
  const metrics = [['Projects', 'projects', FolderKanban], ['Page views (opt-in)', 'pageViews', Eye], ['Messages', 'messages', Mail], ['Resume opens (opt-in)', 'resumeDownloads', Download]];
  return <>
    <p className="eyebrow">OVERVIEW</p>
    <h1>Dashboard.</h1>
    <p className="lede">Your portfolio at a glance.</p>
    {error ? <p role="alert" className="empty-state">
      {error}
    </p> : !data ? <Loader /> : <div className="admin-stats">
      {metrics.map(([label, key, Icon]) => <div className="panel metric" key={key}>
        <Icon size={24} />
        <span>
          {label}
        </span>
        <strong>
          {data[key] ?? '—'}
        </strong>
      </div>)}
    </div>}
    <div className="admin-quick panel">
      <h2>Manage your content</h2>
      {[['Projects', 'projects'], ['Profile', 'profile'], ['Skills', 'skills'], ['Messages', 'messages']].map(([label, path]) => <Link key={path} to={`/admin/${path}`}>
        {label}
        <ArrowUpRight size={17} />
      </Link>)}
    </div>
  </>;
}
