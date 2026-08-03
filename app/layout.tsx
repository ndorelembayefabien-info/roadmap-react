import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
    title: 'Roadmap React + Next.js',
    description: 'De zero aux bonnes bases avec TypeScript',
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
                            <i className="fas fa-code"></i>
                            Roadmap
                        </Link>
                        <div className="nav-links">
                            <Link href="/" className="nav-link">
                                <i className="fas fa-home"></i>
                                Accueil
                            </Link>
                            <Link href="/exercices" className="nav-link">
                                <i className="fas fa-book"></i>
                                Exercices
                            </Link>
                        </div>
                    </div>
                </nav>
                <main>{children}</main>
            </body>
        </html>
    );
}
