import PageHeader from '../components/PageHeader';
import { levelLabels, skillGroups } from '../data/skills.js';

const labels = levelLabels as Record<number, string>;

function Meter({ level }: { level: number }) {
  return (
    <span className="flex gap-1" aria-hidden="true">
      {[1, 2, 3, 4].map((n) => (
        <span key={n} className={`h-1.5 w-6 ${n <= level ? 'bg-navy-900' : 'bg-rule'}`} />
      ))}
    </span>
  );
}

export default function Skills() {
  return (
    <>
      <PageHeader
        title="Skills and Expertise"
        intro="Self-assessed capability indicators, not formal certifications or independently assessed proficiency. Each entry states whether its basis is professional experience, independent study or self-learning."
      />
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-2">
          {skillGroups.map((g: { category: string; skills: { name: string; level: number; basis: string }[] }) => (
            <div key={g.category}>
              <h2 className="text-2xl font-medium">{g.category}</h2>
              <ul className="mt-4 divide-y divide-rule border-y border-rule">
                {g.skills.map((s) => (
                  <li key={s.name} className="flex items-center justify-between gap-4 py-3">
                    <div>
                      <p className="font-medium text-navy-900">{s.name}</p>
                      <p className="text-xs text-charcoal-soft">{s.basis}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Meter level={s.level} />
                      <span className="w-20 text-right text-sm">{labels[s.level]}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-prose text-sm text-charcoal-soft">
          Scale: Learning, Developing, Working, Advanced. Levels are self-assessments and should be read alongside the stated evidence basis. Edit levels in <code>src/data/skills.js</code>.
        </p>
      </section>
    </>
  );
}
