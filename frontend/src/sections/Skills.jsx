import { BrainCircuit, Code2, Database, Layers3, Wrench, Workflow } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { usePortfolio } from '../context/PortfolioContext';

// Local wordmarks keep the toolkit readable even when third-party icon services are unavailable.
const marks = {
  Python: 'Py', Java: 'Jv', C: 'C', HTML5: 'H5', CSS3: 'C3', JavaScript: 'JS',
  'React.js': '⚛', 'Tailwind CSS': 'TW', Vite: 'V', 'Node.js': 'N', 'Express.js': 'Ex',
  MongoDB: 'M', PostgreSQL: 'Pg', Neon: 'Ne', SQLite: 'Sq', Supabase: 'Su',
  NumPy: 'Np', Pandas: 'Pd', Git: 'Git', GitHub: 'GH', 'VS Code': 'VS', 'Prisma ORM': 'Pr',
};
const groupIcons = [Code2, Layers3, Workflow, Database, BrainCircuit, Wrench];

export default function Skills() {
  const { skills } = usePortfolio();
  const groups = skills.reduce((result, skill) => {
    (result[skill.category || 'Other'] ??= []).push(skill);
    return result;
  }, {});
  return (
    <section id="skills" className="section container">
      <SectionHeading
        number="03"
        label="TECHNICAL TOOLKIT"
        title="The tools behind the work."
        description="A practical stack for building responsive, intelligent applications, from interface to database."
      />
      <div className="skills-grid cinematic-skills">
        {Object.entries(groups).map(([category, values], index) => {
          const Icon = groupIcons[index % groupIcons.length];
          return (
            <article className="panel skill-group" key={category}>
              <div className="skill-group-heading"><Icon size={23} strokeWidth={1.5} /><h3>{category}</h3><small>{String(index + 1).padStart(2, '0')}</small></div>
              <div className="skill-items">
                {values.map(s => <div key={s.id || s.name}><span className="skill-mark" aria-hidden="true">{marks[s.name] || '·'}</span><span>{s.name}</span></div>)}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
