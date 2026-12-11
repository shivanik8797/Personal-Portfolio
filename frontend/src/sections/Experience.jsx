import SectionHeading from '../components/SectionHeading';
import { usePortfolio } from '../context/PortfolioContext';
export default function Experience() {
    const { experience } = usePortfolio();
    return <section id="experience" className="container section compact-section"><SectionHeading number="04" label="EXPERIENCE" title="The journey so far."/>
  {experience.length ? <div className="timeline">
      {experience.map((item, i) => <article key={item.id || i} className="timeline-entry">
        <div className="timeline-dot"/>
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
    </div> : <p className="empty-state">Verified experience details will be added here.</p>}</section>;
}
