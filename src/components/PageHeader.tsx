export default function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="border-b border-rule bg-white">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <h1 className="text-4xl font-medium sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-prose text-lg leading-relaxed text-charcoal-soft">{intro}</p>}
      </div>
    </div>
  );
}
