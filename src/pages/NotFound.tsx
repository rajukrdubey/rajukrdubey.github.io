import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <h1 className="text-4xl font-medium">Page not found</h1>
      <p className="mt-4 max-w-prose">The address may be wrong or the page may have moved.</p>
      <Link to="/" className="mt-6 inline-block border-b-2 border-gold pb-0.5 font-medium text-navy-900">
        Return to the homepage
      </Link>
    </div>
  );
}
