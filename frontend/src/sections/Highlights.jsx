import { usePortfolio } from '../context/PortfolioContext';

export default function Highlights() {
  const { projects, certificates } = usePortfolio();
  const metrics = [
    { value: projects.length, label: 'Selected projects' },
    { value: projects.filter(p => /independent/i.test(p.ownership || '')).length, label: 'Independent builds' },
    { value: projects.filter(p => p.liveUrl).length, label: 'Live projects' },
    { value: certificates.length, label: 'Certificate records' },
  ];
  return (
    <section className="container highlights" aria-label="Portfolio highlights">
      {metrics.map(({ value, label }) => (
        <div className="highlight-item" key={label}>
          <strong>{String(value).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}
