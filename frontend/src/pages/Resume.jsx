import { Link } from 'react-router-dom';
import { ArrowLeft, Download, FileText } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { safeUrl } from '../data/portfolio';
import { track } from '../services/api';
export default function Resume() {
  const { profile } = usePortfolio();
  const url = safeUrl(profile.resumeUrl);
  return <section className="container page">
    <Link to="/" className="inline-link"><ArrowLeft size={16} /> Back home</Link>
    <p className="eyebrow">PROFILE / RESUME</p>
    <h1>Resume.</h1>
    <div className="panel resume-panel">
      <FileText size={42} strokeWidth={1.3} />
      <h2>
        {profile.name}
      </h2>
      {url ? <>
        <a

          className="button primary"

          href={url}

          download

          target="_blank"

          rel="noreferrer"

          onClick={() => track('resume_download', '/resume')}

        ><Download size={18} /> Open / download resume</a>
        <iframe title="Resume preview" src={url} className="resume-frame" />
      </> : <p className="muted">A verified resume has not been uploaded yet. Please visit the GitHub profile for current projects.</p>}
    </div>
  </section>;
}
