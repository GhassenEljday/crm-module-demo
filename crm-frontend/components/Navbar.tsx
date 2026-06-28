'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="font-semibold text-gray-900 text-lg">
          North Human Solutions
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex gap-6">
          <Link href="/opportunities" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
            Opportunities
          </Link>
          <Link href="/pipeline" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
            Pipeline
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className={`block w-5 h-0.5 bg-gray-900 transition-transform duration-200 ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-gray-900 transition-opacity duration-200 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-gray-900 transition-transform duration-200 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col gap-4 pb-2">
          <Link
            href="/opportunities"
            onClick={() => setOpen(false)}
            className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            Opportunities
          </Link>
          <Link
            href="/pipeline"
            onClick={() => setOpen(false)}
            className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            Pipeline
          </Link>
        </div>
      )}
    </nav>
  );
}