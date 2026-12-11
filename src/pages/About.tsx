import PageHeader from '../components/PageHeader';
import Timeline from '../components/Timeline';
import { profile } from '../data/profile.js';

export default function About() {
  const study = profile.independentLearning[0];
  return (
    <>
      <PageHeader title="About" intro={profile.headline.split(' | ').join(', ')} />

      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed">
            {profile.about.map((para: string) => (
              <p key={para.slice(0, 24)} className="max-w-prose">
                {para}
              </p>
            ))}
          </div>

          <div>
            <h2 className="text-2xl font-medium">Career journey</h2>
            <div className="mt-6">
              <Timeline entries={profile.timeline} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-medium">Education</h2>
            {profile.education.map((e: { degree: string; year: string; institution: string }) => (
              <p key={e.degree} className="mt-3">
                {e.degree}, {e.year}
                {e.institution ? `, ${e.institution}` : ''}
              </p>
            ))}
          </div>
          <div>
            <h2 className="text-2xl font-medium">Employment</h2>
            {profile.experience.map((x: { role: string; organisation: string; period: string; note: string }) => (
              <div key={x.role} className="mt-3">
                <p className="font-medium">
                  {x.role}, {x.organisation}
                </p>
                <p className="text-sm text-charcoal-soft">
                  {x.period}. {x.note}
                </p>
              </div>
            ))}
          </div>
          <div>
            <h2 className="text-2xl font-medium">Independent study</h2>
            <p className="mt-3 font-medium">
              {study.title}, {study.period}
            </p>
            <p className="text-sm text-charcoal-soft">{study.note}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-2xl font-medium">Knowledge areas from independent study</h2>
        <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {study.areas.map((a: string) => (
            <li key={a} className="border-b border-rule py-2 text-sm">
              {a}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
