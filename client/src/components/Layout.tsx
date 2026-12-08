import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-charcoal-600 bg-charcoal-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-lg font-bold text-amber-crypt">
            🕵️ JobCrypt <span className="text-bone/60 font-normal">Detectives</span>
          </Link>
          <nav className="flex gap-4 text-sm text-bone/70">
            {/* Add nav links as pages get built */}
            <Link to="/" className="hover:text-amber-crypt">Home</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
    </div>
  );
}