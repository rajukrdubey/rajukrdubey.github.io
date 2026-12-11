import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { profile } from '../data/profile.js';

// A link still containing "your-" is a placeholder and is hidden from visitors.
const isSet = (v: string) => Boolean(v) && !v.includes('your-') && !v.includes('example.com');

export default function Contact() {
  const { email, linkedin, github } = profile.contact;
  const subject = encodeURIComponent('Enquiry from your portfolio website');
  const row = 'flex items-center gap-3 border-b border-rule py-4';

  return (
    <>
      <PageHeader
        title="Contact"
        intro="For research collaboration, advisory conversations or opportunities in public policy and governance."
      />
      <section className="mx-auto max-w-3xl px-5 py-10">
        <ul className="border-t border-rule bg-white px-5">
          {isSet(email) && (
            <li className={row}>
              <Mail size={20} aria-hidden="true" />
              <a href={`mailto:${email}?subject=${subject}`} className="underline underline-offset-2">
                {email}
              </a>
            </li>
          )}
          {isSet(linkedin) && (
            <li className={row}>
              <Linkedin size={20} aria-hidden="true" />
              <a href={linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                LinkedIn profile
              </a>
            </li>
          )}
          {isSet(github) && (
            <li className={row}>
              <Github size={20} aria-hidden="true" />
              <a href={github} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                GitHub profile
              </a>
            </li>
          )}
          <li className={row}>
            <MapPin size={20} aria-hidden="true" />
            <span>{profile.location}</span>
          </li>
        </ul>

        {isSet(email) && (
          <a
            href={`mailto:${email}?subject=${subject}`}
            className="mt-6 inline-block bg-navy-900 px-5 py-3 text-sm font-medium text-white hover:bg-navy-800"
          >
            Send an email
          </a>
        )}

        {import.meta.env.DEV && (!isSet(linkedin) || !isSet(github)) && (
          <p className="mt-6 text-sm text-charcoal-soft">
            Developer note (hidden on the live site): add your LinkedIn and GitHub URLs in src/data/profile.js to show them here.
          </p>
        )}
      </section>
    </>
  );
}
