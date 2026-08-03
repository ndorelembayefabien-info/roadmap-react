'use client';

import { useState } from 'react';
import { InputFocus } from '../../components/InputFocus';
import { RenderCounter } from '../../components/RenderCounter';
import { TimerRef } from '../../components/TimerRef';
import './page.css';

export default function Jour4Page() {
    const [showInputFocus, setShowInputFocus] = useState(true);
    const [showRenderCounter, setShowRenderCounter] = useState(true);
    const [showTimerRef, setShowTimerRef] = useState(true);

    return (
        <div className="jour4-container">
            <h1 className="jour4-title">
                <i className="fas fa-book-open"></i> Exercices - Jour 4
            </h1>
            <h2 className="jour4-subtitle">
                <i className="fas fa-bullseye"></i> useRef - References et valeurs persistantes
            </h2>

            <section className="jour4-section">
                <h3 className="jour4-section-title">
                    <i className="fas fa-mouse-pointer"></i> Focus automatique avec useRef
                </h3>
                
                <div className="jour4-controls">
                    <label>
                        <input
                            type="checkbox"
                            checked={showInputFocus}
                            onChange={() => setShowInputFocus(!showInputFocus)}
                        />
                        Afficher le composant
                    </label>
                </div>
                
                {showInputFocus && <InputFocus />}
                
                {!showInputFocus && (
                    <div className="jour4-message">
                        <p><i className="fas fa-eye-slash"></i> InputFocus est masque</p>
                    </div>
                )}
            </section>

            <section className="jour4-section">
                <h3 className="jour4-section-title">
                    <i className="fas fa-chart-bar"></i> Compteur de rendus avec useRef
                </h3>
                
                <div className="jour4-controls">
                    <label>
                        <input
                            type="checkbox"
                            checked={showRenderCounter}
                            onChange={() => setShowRenderCounter(!showRenderCounter)}
                        />
                        Afficher le composant
                    </label>
                </div>
                
                {showRenderCounter && <RenderCounter />}
                
                {!showRenderCounter && (
                    <div className="jour4-message">
                        <p><i className="fas fa-eye-slash"></i> RenderCounter est masque</p>
                    </div>
                )}
            </section>

            <section className="jour4-section">
                <h3 className="jour4-section-title">
                    <i className="fas fa-clock"></i> Timer avec useRef
                </h3>
                
                <div className="jour4-controls">
                    <label>
                        <input
                            type="checkbox"
                            checked={showTimerRef}
                            onChange={() => setShowTimerRef(!showTimerRef)}
                        />
                        Afficher le composant
                    </label>
                </div>
                
                {showTimerRef && <TimerRef />}
                
                {!showTimerRef && (
                    <div className="jour4-message">
                        <p><i className="fas fa-eye-slash"></i> TimerRef est masque</p>
                    </div>
                )}
            </section>

            <section className="jour4-section">
                <h3 className="jour4-section-title">
                    <i className="fas fa-graduation-cap"></i> Comprendre useRef
                </h3>
                
                <div className="jour4-explications">
                    <div className="jour4-explication-card">
                        <h4><i className="fas fa-code"></i> 1. Acces au DOM</h4>
                        <code>{`const inputRef = useRef<HTMLInputElement>(null);
inputRef.current?.focus();`}</code>
                        <p>Permet d'acceder directement a un element HTML</p>
                    </div>
                    
                    <div className="jour4-explication-card">
                        <h4><i className="fas fa-sync"></i> 2. Compteur de rendus</h4>
                        <code>{`const renderCount = useRef(0);
renderCount.current++;`}</code>
                        <p>Stocke une valeur qui persiste sans re-render</p>
                    </div>
                    
                    <div className="jour4-explication-card">
                        <h4><i className="fas fa-stopwatch"></i> 3. Timer</h4>
                        <code>{`const timerRef = useRef<NodeJS.Timeout | null>(null);
timerRef.current = setInterval(...);`}</code>
                        <p>Stocke l'ID du timer sans re-render</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
