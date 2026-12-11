import SectionHeading from '../components/SectionHeading';
import { usePortfolio } from '../context/PortfolioContext';
export default function Education() {
  const { education } = usePortfolio();
  return <section id="education" className="container section compact-section"><SectionHeading number="05" label="EDUCATION" title="Learning by doing." />
    {education.length ? <div className="timeline">
      {education.map((item, i) => <article key={item.id || i} className="timeline-entry">
        <div className="timeline-dot" />
        <p className="eyebrow">
          {item.startDate || item.period || ''}
          {item.endDate ? ` — ${item.endDate}` : ''}
        </p>
        <h3>
          {item.title}
        </h3>
        <p className="accent">
          {item.organization || item.institution}
        </p>
        <p>
          {item.description}
        </p>
      </article>)}
    </div> : <p className="empty-state">Verified education details will be added here.</p>}</section>;
}
