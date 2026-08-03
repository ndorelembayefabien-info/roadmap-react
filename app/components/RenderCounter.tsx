'use client';

import React, { useRef, useState, useEffect } from 'react';
import './RenderCounter.css';

export function RenderCounter() {
    // 📊 Compteur de rendus (ne déclenche pas de re-render)
    const renderCount = useRef(0);
    const previousValueRef = useRef<number>(0);
    
    // 📊 State du compteur
    const [count, setCount] = useState(0);
    const [isActive, setIsActive] = useState(true);

    // ⚡ Incrémente à chaque rendu
    renderCount.current = renderCount.current + 1;

    // 📝 Sauvegarder la valeur précédente
    useEffect(() => {
        previousValueRef.current = count;
    }, [count]);

    return (
        <div className="render-counter">
            <h3 className="render-counter__title">
                <i className="fas fa-chart-bar"></i> Compteur de rendus avec useRef
            </h3>
            
            <div className="render-counter__stats">
                <div className="render-counter__stat">
                    <span className="render-counter__stat-label">Valeur actuelle :</span>
                    <span className="render-counter__stat-value">{count}</span>
                </div>
                <div className="render-counter__stat">
                    <span className="render-counter__stat-label">Valeur precedente :</span>
                    <span className="render-counter__stat-value">{previousValueRef.current}</span>
                </div>
                <div className="render-counter__stat render-counter__stat--highlight">
                    <span className="render-counter__stat-label">
                        <i className="fas fa-sync"></i> Nombre de rendus :
                    </span>
                    <span className="render-counter__stat-value">{renderCount.current}</span>
                </div>
            </div>
            
            <div className="render-counter__actions">
                <button 
                    className="render-counter__btn render-counter__btn--primary"
                    onClick={() => setCount(count + 1)}
                >
                    <i className="fas fa-plus"></i> Incrementer
                </button>
                <button 
                    className="render-counter__btn render-counter__btn--secondary"
                    onClick={() => setCount(count - 1)}
                >
                    <i className="fas fa-minus"></i> Decrementer
                </button>
                <button 
                    className="render-counter__btn render-counter__btn--danger"
                    onClick={() => setCount(0)}
                >
                    <i className="fas fa-undo"></i> Reset
                </button>
            </div>
            
            <button 
                className="render-counter__toggle"
                onClick={() => setIsActive(!isActive)}
            >
                {isActive ? <><i className="fas fa-eye-slash"></i> Masquer</> : <><i className="fas fa-eye"></i> Afficher</>}
            </button>
            
            {isActive && (
                <div className="render-counter__info">
                    <p><i className="fas fa-info-circle"></i> Chaque clic declenche un re-render</p>
                    <p><i className="fas fa-info-circle"></i> Le compteur de rendus augmente a chaque fois</p>
                    <p><i className="fas fa-info-circle"></i> La valeur precedente est sauvegardee avec useRef</p>
                </div>
            )}
        </div>
    );
}
