import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mon Roadmap',
  description: 'De zéro aux bonnes bases avec TypeScript',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <nav className="nav-bar">
          <div className="nav-container">
            <Link href="/" className="nav-logo">
              Mon Roadmap
            </Link>
            <div className="nav-links">
              <Link href="/" className="nav-link">Accueil</Link>
              <Link href="/exercices/jour1" className="nav-link">Exercices</Link>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}