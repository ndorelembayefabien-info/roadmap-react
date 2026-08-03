'use client';

import { useToggle } from '../hooks/useToggle';
import './ToggleDemo.css';

export function ToggleDemo() {
    const { value: isActive, toggle, setTrue, setFalse } = useToggle(false);

    return (
        <div className="toggle-demo">
            <h3 className="toggle-demo__title">
                <i className="fas fa-toggle-on"></i> useToggle
            </h3>
            
            <div className={`toggle-demo__status ${isActive ? 'toggle-demo__status--active' : ''}`}>
                <p>
                    <i className={`fas ${isActive ? 'fa-check-circle' : 'fa-circle'}`}></i>
                    Statut: <strong>{isActive ? 'Actif ✅' : 'Inactif ❌'}</strong>
                </p>
            </div>
            
            <div className="toggle-demo__actions">
                <button className="toggle-demo__btn toggle-demo__btn--toggle" onClick={toggle}>
                    <i className="fas fa-sync"></i> Basculer
                </button>
                <button className="toggle-demo__btn toggle-demo__btn--true" onClick={setTrue}>
                    <i className="fas fa-check"></i> Activer
                </button>
                <button className="toggle-demo__btn toggle-demo__btn--false" onClick={setFalse}>
                    <i className="fas fa-times"></i> Désactiver
                </button>
            </div>
            
            <div className="toggle-demo__info">
                <p><i className="fas fa-code"></i> Hook: <strong>useToggle</strong></p>
            </div>
        </div>
    );
}
