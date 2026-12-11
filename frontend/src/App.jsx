import { lazy, Suspense, useEffect, useState } from 'react';
import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import ScrollProgress from './components/ScrollProgress';
import ProtectedRoute from './components/ProtectedRoute';
import Loader from './components/Loader';
import Home from './pages/Home';
import { track } from './services/api';
const AllProjects = lazy(() => import('./pages/AllProjects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const Resume = lazy(() => import('./pages/Resume'));
const NotFound = lazy(() => import('./pages/NotFound'));
const AdminLogin = lazy(() => import('./admin/AdminLogin'));
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const Dashboard = lazy(() => import('./admin/Dashboard'));
const ManageProjects = lazy(() => import('./admin/ManageProjects'));
const ManageProfile = lazy(() => import('./admin/ManageProfile'));
const ManageSkills = lazy(() => import('./admin/ManageSkills'));
const ManageExperience = lazy(() => import('./admin/ManageExperience'));
const ManageEducation = lazy(() => import('./admin/ManageEducation'));
const ManageCertificates = lazy(() => import('./admin/ManageCertificates'));
const Messages = lazy(() => import('./admin/Messages'));
function PublicLayout() {
  const [command, setCommand] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const listener = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommand(v => !v);
      }
    };
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);
  useEffect(() => {
    if (location.hash) {
      const frame = requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, location.hash]);
  useEffect(() => {
    track('page_view', location.pathname);
  }, [location.pathname]);
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <ScrollProgress />
    <Navbar onCommand={() => setCommand(true)} />
    <main id="main-content" tabIndex={-1}>
      <Suspense fallback={<div className="container page">
        <Loader />
      </div>}>
        <Outlet />
      </Suspense>
    </main>
    <Footer />
    <CommandPalette open={command} onClose={() => setCommand(false)} />
  </>;
}
export default function App() {
  return <Suspense fallback={<div className="container page">
    <Loader />
  </div>}>
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<AllProjects />} />
        <Route path="projects/:slug" element={<ProjectDetails />} />
        <Route path="resume" element={<Resume />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="admin/login" element={<AdminLogin />} />
      <Route element={<ProtectedRoute />}>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<ManageProjects />} />
          <Route path="profile" element={<ManageProfile />} />
          <Route path="skills" element={<ManageSkills />} />
          <Route path="experience" element={<ManageExperience />} />
          <Route path="education" element={<ManageEducation />} />
          <Route path="certificates" element={<ManageCertificates />} />
          <Route path="messages" element={<Messages />} />
        </Route>
      </Route>
    </Routes>
  </Suspense>;
}
