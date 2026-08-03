'use client';

import Link from 'next/link';
import './page.css';

export default function ExercicesIndexPage() {
    const jours = [
        { id: 1, titre: 'Props', description: 'Les bases des props en TypeScript', date: 'Jour 1' },
        { id: 2, titre: 'State avec useState', description: 'Gestion de l\'etat local', date: 'Jour 2' },
        { id: 3, titre: 'useEffect', description: 'Effets de bord et appels API', date: 'Jour 3' },
        { id: 4, titre: 'useRef', description: 'Acces au DOM et valeurs persistantes', date: 'Jour 4' },
        { id: 5, titre: 'useContext', description: 'Partage de donnees sans prop drilling', date: 'Jour 5' },
        { id: 6, titre: 'useReducer', description: 'Gestion d\'etat complexe', date: 'Jour 6' },
        { id: 7, titre: 'Custom Hooks', description: 'Creation de hooks personnalises', date: 'Jour 7' },
    ];

    return (
        <div className="exercices-index">
            <h1 className="exercices-index__title">
                <i className="fas fa-list"></i> Tous les exercices
            </h1>
            <p className="exercices-index__subtitle">
                <i className="fas fa-road"></i> Parcours progressif React + Next.js
            </p>

            <div className="exercices-index__grid">
                {jours.map((jour) => (
                    <Link
                        key={jour.id}
                        href={`/exercices/jour${jour.id}`}
                        className="exercices-index__card"
                    >
                        <div className="exercices-index__card-header">
                            <span className="exercices-index__card-badge">
                                {jour.date}
                            </span>
                            <span className="exercices-index__card-arrow">
                                <i className="fas fa-arrow-right"></i>
                            </span>
                        </div>
                        <h2 className="exercices-index__card-title">
                            {jour.titre}
                        </h2>
                        <p className="exercices-index__card-description">
                            {jour.description}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
