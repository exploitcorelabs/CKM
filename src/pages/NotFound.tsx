import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-white px-4 py-16">
      <div className="max-w-lg text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-green-800">404 · Page not found</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">We couldn’t find that page.</h1>
        <p className="mt-4 text-base leading-7 text-gray-600">
          The address may be incorrect, or the page may have moved. You can return to the CKM homepage or browse the hospital website.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary"><Home className="h-4 w-4" /> Go to homepage</Link>
          <button type="button" onClick={() => window.history.back()} className="btn-outline"><ArrowLeft className="h-4 w-4" /> Go back</button>
        </div>
      </div>
    </main>
  );
}
