import { Link } from 'react-router-dom';
import { profile } from '../data/profile.js';
import { publications } from '../data/publications.js';
import StatusBadge from '../components/StatusBadge';

const heroLinks: { label: string; to?: string; href?: string; primary?: boolean }[] = [
  { label: 'Explore My Research', to: '/research', primary: true },
  { label: 'View My Projects', to: '/projects' },
  { label: 'Download Resume', href: profile.resumePdf },
  { label: 'Contact Me', to: '/contact' },
];

export default function Home() {
  return (
    <>
      <section className="bg-navy-900 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h1 className="font-serif text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl">
              {profile.hero.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <div className="mt-6 h-px w-20 bg-gold" aria-hidden="true" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100">{profile.hero.subheadline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {heroLinks.map((b) => {
                const cls = b.primary
                  ? 'rounded-sm bg-gold px-5 py-3 text-sm font-semibold text-navy-950 hover:bg-gold-light'
                  : 'rounded-sm border border-white/40 px-5 py-3 text-sm font-medium text-white hover:bg-white/10';
                return b.href ? (
                  <a key={b.label} href={`${import.meta.env.BASE_URL}${b.href}`} download className={cls}>
                    {b.label}
                  </a>
                ) : (
                  <Link key={b.label} to={b.to!} className={cls}>
                    {b.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <aside className="border-l-2 border-gold bg-navy-800 p-6" aria-label="Areas of work">
            <h2 className="font-serif text-xl text-white">Areas of interest and intended practice</h2>
            <ul className="mt-4 space-y-2 text-sm text-navy-100">
              {profile.careerInterests.map((i) => (
                <li key={i} className="border-b border-white/10 pb-2 last:border-0">
                  {i}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-3xl font-medium">Professional profile</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed">{profile.summary}</p>
            <p className="mt-4 max-w-prose leading-relaxed text-charcoal-soft">{profile.careerObjective}</p>
            <Link to="/about" className="mt-6 inline-block border-b-2 border-gold pb-0.5 font-medium text-navy-900">
              Read the full background
            </Link>
          </div>

          <dl className="space-y-5 border-t border-rule pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <dt className="text-sm font-semibold text-navy-900">Education</dt>
              <dd className="mt-1 text-sm">
                {profile.education[0].degree}, {profile.education[0].year}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-navy-900">Employment</dt>
              <dd className="mt-1 text-sm">
                {profile.experience[0].role}, {profile.experience[0].organisation}, {profile.experience[0].period}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-navy-900">Independent study</dt>
              <dd className="mt-1 text-sm">
                {profile.independentLearning[0].title}, {profile.independentLearning[0].period}.{' '}
                <span className="text-charcoal-soft">Self-directed; not employment or a qualification.</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-t border-rule bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-3xl font-medium">Selected research</h2>
            <Link to="/research" className="border-b-2 border-gold pb-0.5 text-sm font-medium text-navy-900">
              All research
            </Link>
          </div>
          <p className="mt-2 text-sm text-charcoal-soft">
            These are independent practice samples, not completed or published empirical research.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {publications.slice(0, 3).map((p) => (
              <article key={p.id} className="flex flex-col border border-rule p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-charcoal-soft">{p.category}</span>
                  <StatusBadge status={p.status as 'Sample'} />
                </div>
                <h3 className="mt-3 text-xl font-medium leading-snug">
                  <Link to={`/research/${p.id}`} className="hover:underline">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed">{p.summary}</p>
                <time dateTime={p.date} className="mt-4 text-xs text-charcoal-soft">
                  Draft date: {p.date}
                </time>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
