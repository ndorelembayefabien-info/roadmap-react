'use client';

import { useState } from 'react';
import { CounterWithHook } from '../../components/CounterWithHook';
import { CounterWithHook2 } from '../../components/CounterWithHook2';
import { LocalStorageDemo } from '../../components/LocalStorageDemo';
import { ToggleDemo } from '../../components/ToggleDemo';
import { WindowSizeDemo } from '../../components/WindowSizeDemo';
import './page.css';

export default function Jour7Page() {
    const [showCounter1, setShowCounter1] = useState(true);
    const [showCounter2, setShowCounter2] = useState(true);
    const [showLocalStorage, setShowLocalStorage] = useState(true);
    const [showToggle, setShowToggle] = useState(true);
    const [showWindowSize, setShowWindowSize] = useState(true);

    return (
        <div className="jour7-container">
            <h1 className="jour7-title">
                <i className="fas fa-book-open"></i> Exercices - Jour 7
            </h1>
            <h2 className="jour7-subtitle">
                <i className="fas fa-tools"></i> Custom Hooks - Creation de hooks personnalises
            </h2>

            <section className="jour7-section">
                <h3 className="jour7-section-title">
                    <i className="fas fa-calculator"></i> useCounter (2 exemples)
                </h3>
                
                <div className="jour7-grid">
                    <div className="jour7-grid-item">
                        <div className="jour7-controls">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={showCounter1}
                                    onChange={() => setShowCounter1(!showCounter1)}
                                />
                                Afficher pas=1
                            </label>
                        </div>
                        {showCounter1 && <CounterWithHook />}
                    </div>
                    
                    <div className="jour7-grid-item">
                        <div className="jour7-controls">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={showCounter2}
                                    onChange={() => setShowCounter2(!showCounter2)}
                                />
                                Afficher pas=5
                            </label>
                        </div>
                        {showCounter2 && <CounterWithHook2 />}
                    </div>
                </div>
            </section>

            <section className="jour7-section">
                <h3 className="jour7-section-title">
                    <i className="fas fa-database"></i> useLocalStorage
                </h3>
                
                <div className="jour7-controls">
                    <label>
                        <input
                            type="checkbox"
                            checked={showLocalStorage}
                            onChange={() => setShowLocalStorage(!showLocalStorage)}
                        />
                        Afficher le composant
                    </label>
                </div>
                
                {showLocalStorage && <LocalStorageDemo />}
            </section>

            <section className="jour7-section">
                <h3 className="jour7-section-title">
                    <i className="fas fa-toggle-on"></i> useToggle
                </h3>
                
                <div className="jour7-controls">
                    <label>
                        <input
                            type="checkbox"
                            checked={showToggle}
                            onChange={() => setShowToggle(!showToggle)}
                        />
                        Afficher le composant
                    </label>
                </div>
                
                {showToggle && <ToggleDemo />}
            </section>

            <section className="jour7-section">
                <h3 className="jour7-section-title">
                    <i className="fas fa-desktop"></i> useWindowSize
                </h3>
                
                <div className="jour7-controls">
                    <label>
                        <input
                            type="checkbox"
                            checked={showWindowSize}
                            onChange={() => setShowWindowSize(!showWindowSize)}
                        />
                        Afficher le composant
                    </label>
                </div>
                
                {showWindowSize && <WindowSizeDemo />}
            </section>

            <section className="jour7-section">
                <h3 className="jour7-section-title">
                    <i className="fas fa-graduation-cap"></i> Comprendre les Custom Hooks
                </h3>
                
                <div className="jour7-explications">
                    <div className="jour7-explication-card">
                        <h4><i className="fas fa-rule"></i> 1. Regle des hooks</h4>
                        <p>Les hooks personnalises doivent commencer par <strong>use</strong></p>
                        <code>{`function useCounter() { ... }`}</code>
                        <p>Exemple: <strong>useCounter</strong>, <strong>useLocalStorage</strong></p>
                    </div>
                    
                    <div className="jour7-explication-card">
                        <h4><i className="fas fa-arrows-rotate"></i> 2. Reutilisables</h4>
                        <p>Un hook peut etre utilise dans plusieurs composants</p>
                        <code>{`const { count, increment } = useCounter(0, 1);`}</code>
                        <p>Le meme hook avec des parametres differents</p>
                    </div>
                    
                    <div className="jour7-explication-card">
                        <h4><i className="fas fa-box-archive"></i> 3. Isolés</h4>
                        <p>Chaque composant a sa propre instance du hook</p>
                        <code>{`// 2 composants utilisent useCounter`}</code>
                        <p>Ils ont chacun leur propre etat</p>
                    </div>
                    
                    <div className="jour7-explication-card">
                        <h4><i className="fas fa-bolt"></i> 4. Pourquoi ?</h4>
                        <p><strong>Réutiliser</strong> du code entre composants</p>
                        <p><strong>Simplifier</strong> les composants</p>
                        <p><strong>Faciliter</strong> les tests</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
