import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, UserRound, Code2, BriefcaseBusiness, Award, Mail, PanelLeftClose, Menu, LogOut, ArrowUpRight, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
const links = [['Dashboard', '/admin', LayoutDashboard], ['Projects', '/admin/projects', FolderKanban], ['Profile', '/admin/profile', UserRound], ['Skills', '/admin/skills', Code2], ['Experience', '/admin/experience', BriefcaseBusiness], ['Education', '/admin/education', GraduationCap], ['Certificates', '/admin/certificates', Award], ['Messages', '/admin/messages', Mail]];
export default function AdminLayout() {
  const { logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  return <div className={`admin-shell ${collapsed ? 'collapsed' : ''}`}>
    <aside className={`admin-sidebar ${mobile ? 'open' : ''}`}>
      <div className="admin-brand">
        <Link className="brand" to="/admin">SK<span>.</span></Link>
        <button

          className="icon-button desktop-collapse"

          onClick={() => setCollapsed(!collapsed)}

          aria-label="Toggle sidebar"

        >
          <PanelLeftClose size={18} />
        </button>
        <button

          className="icon-button admin-mobile-menu"

          onClick={() => setMobile(false)}

          aria-label="Close admin navigation"

        >
          <PanelLeftClose size={18} />
        </button>
      </div>
      <p className="eyebrow sidebar-label">WORKSPACE</p>
      <nav aria-label="Admin navigation">
        {links.map(([label, path, Icon]) => <NavLink

          end={path === '/admin'}

          key={path}

          to={path}

          onClick={() => setMobile(false)}

          title={label}

        >
          <Icon size={19} />
          <span>
            {label}
          </span>
        </NavLink>)}
      </nav>
      <div className="sidebar-bottom">
        <Link to="/" title="Public website">
          <ArrowUpRight size={19} />
          <span>Public website</span>
        </Link>
        <button onClick={logout} title="Sign out">
          <LogOut size={19} />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
    <div className="admin-main">
      <header className="admin-top">
        <button

          className="icon-button admin-mobile-menu"

          aria-label="Toggle admin navigation"

          aria-expanded={mobile}

          onClick={() => setMobile(!mobile)}

        >
          <Menu />
        </button>
        <span className="eyebrow">PORTFOLIO / CONTROL ROOM</span>
        <ThemeToggle />
      </header>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  </div>;
}
