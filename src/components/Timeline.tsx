type Entry = { period: string; title: string; type: string };

const kinds: Record<string, { label: string; dot: string }> = {
  education: { label: 'Education', dot: 'bg-navy-900 border-navy-900' },
  employment: { label: 'Employment', dot: 'bg-navy-900 border-navy-900' },
  independent: { label: 'Independent study (not employment)', dot: 'bg-white border-gold' },
  transition: { label: 'Current direction', dot: 'bg-gold border-gold' },
};

export default function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <div>
      <ol className="relative ml-2 border-l border-rule">
        {entries.map((e) => {
          const k = kinds[e.type] ?? kinds.education;
          return (
            <li key={e.period + e.title} className="relative pb-8 pl-8 last:pb-0">
              <span
                className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 ${k.dot}`}
                aria-hidden="true"
              />
              <p className="text-sm font-semibold text-gold-dark">{e.period}</p>
              <p className="mt-1 text-lg font-medium text-navy-900">{e.title}</p>
              <p className="mt-1 text-sm text-charcoal-soft">{k.label}</p>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 text-sm text-charcoal-soft">
        Filled dots mark education and paid employment. The hollow gold dot marks independent study.
      </p>
    </div>
  );
}
