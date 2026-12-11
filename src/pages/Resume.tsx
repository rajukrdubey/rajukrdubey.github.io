import { Download, Printer } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import resume from '../data/resume.json';
import { profile } from '../data/profile.js';

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-8 border-b border-navy-900 pb-1 text-lg font-semibold uppercase tracking-wide">{children}</h2>
);

export default function Resume() {
  return (
    <>
      <div className="no-print">
        <PageHeader title="Resume" intro="A plain, single-column layout that applicant tracking systems can read." />
      </div>
      <section className="mx-auto max-w-3xl px-5 py-10">
        <div className="no-print flex flex-wrap gap-3">
          <a
            href={`${import.meta.env.BASE_URL}${profile.resumePdf}`}
            download
            className="inline-flex items-center gap-2 bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
          >
            <Download size={16} aria-hidden="true" /> Download PDF
          </a>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 border border-navy-900 px-4 py-2 text-sm font-medium text-navy-900 hover:bg-navy-100"
          >
            <Printer size={16} aria-hidden="true" /> Print this page
          </button>
        </div>

        <article className="mt-8 bg-white p-6 sm:p-10">
          <h1 className="text-3xl font-semibold">{resume.name}</h1>
          <p className="mt-1 text-sm text-charcoal-soft">{resume.title}</p>
          <p className="mt-2 text-sm">
            {[resume.location, resume.email, ...resume.links].join(' | ')}
          </p>

          <H>Professional summary</H>
          <p className="mt-3 leading-relaxed">{resume.summary}</p>

          <H>Education</H>
          {resume.education.map((e) => (
            <div key={e.degree} className="mt-3">
              <p className="font-semibold">{e.degree}</p>
              <p className="text-sm">
                {e.institution}, {e.year}
              </p>
            </div>
          ))}

          <H>Employment</H>
          {resume.employment.map((e) => (
            <div key={e.role} className="mt-3">
              <p className="font-semibold">
                {e.role}, {e.organisation}
              </p>
              <p className="text-sm text-charcoal-soft">{e.period}</p>
              <ul className="mt-1 list-disc pl-5">
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}

          <H>Independent research and projects</H>
          {resume.projects.map((p) => (
            <div key={p.title} className="mt-3">
              <p className="font-semibold">
                {p.title} ({p.period})
              </p>
              <p className="text-sm text-charcoal-soft">{p.note}</p>
              <ul className="mt-1 list-disc pl-5">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}

          <H>Technical and research skills</H>
          <ul className="mt-3 space-y-1">
            {resume.skills.map((g) => (
              <li key={g.group}>
                <span className="font-semibold">{g.group}:</span> {g.items}
              </li>
            ))}
          </ul>

          <H>Policy and governance knowledge</H>
          <p className="mt-3 text-sm text-charcoal-soft">{resume.knowledgeNote}</p>
          <p className="mt-2">{resume.knowledge.join('; ')}.</p>

          {resume.certifications.length > 0 && (
            <>
              <H>Courses and certifications</H>
              <ul className="mt-3 list-disc pl-5">
                {resume.certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </>
          )}
        </article>
      </section>
    </>
  );
}
