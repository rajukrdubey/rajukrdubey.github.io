type Status = 'Sample' | 'In Progress' | 'Completed' | 'Published';

const styles: Record<Status, string> = {
  Sample: 'border-gold-dark text-gold-dark bg-gold/10',
  'In Progress': 'border-navy-700 text-navy-700 bg-navy-100',
  Completed: 'border-charcoal text-charcoal bg-rule/50',
  Published: 'border-navy-900 text-white bg-navy-900',
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-block rounded-sm border px-2 py-0.5 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}
