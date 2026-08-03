'use client';

import { useState } from 'react';
import { CounterReducer } from '../../components/CounterReducer';
import { CounterWithPayload } from '../../components/CounterWithPayload';
import { TodoReducer } from '../../components/TodoReducer';
import './page.css';

export default function Jour6Page() {
    const [showCounter, setShowCounter] = useState(true);
    const [showPayload, setShowPayload] = useState(true);
    const [showTodo, setShowTodo] = useState(true);

    return (
        <div className="jour6-container">
            <h1 className="jour6-title">
                <i className="fas fa-book-open"></i> Exercices - Jour 6
            </h1>
            <h2 className="jour6-subtitle">
                <i className="fas fa-code-branch"></i> useReducer - Gestion d'etat complexe
            </h2>

            <section className="jour6-section">
                <h3 className="jour6-section-title">
                    <i className="fas fa-calculator"></i> Compteur avec useReducer
                </h3>
                
                <div className="jour6-controls">
                    <label>
                        <input
                            type="checkbox"
                            checked={showCounter}
                            onChange={() => setShowCounter(!showCounter)}
                        />
                        Afficher le composant
                    </label>
                </div>
                
                {showCounter && <CounterReducer />}
            </section>

            <section className="jour6-section">
                <h3 className="jour6-section-title">
                    <i className="fas fa-cogs"></i> Compteur avec payload
                </h3>
                
                <div className="jour6-controls">
                    <label>
                        <input
                            type="checkbox"
                            checked={showPayload}
                            onChange={() => setShowPayload(!showPayload)}
                        />
                        Afficher le composant
                    </label>
                </div>
                
                {showPayload && <CounterWithPayload />}
            </section>

            <section className="jour6-section">
                <h3 className="jour6-section-title">
                    <i className="fas fa-tasks"></i> Todo avec useReducer
                </h3>
                
                <div className="jour6-controls">
                    <label>
                        <input
                            type="checkbox"
                            checked={showTodo}
                            onChange={() => setShowTodo(!showTodo)}
                        />
                        Afficher le composant
                    </label>
                </div>
                
                {showTodo && <TodoReducer />}
            </section>

            <section className="jour6-section">
                <h3 className="jour6-section-title">
                    <i className="fas fa-graduation-cap"></i> Comprendre useReducer
                </h3>
                
                <div className="jour6-explications">
                    <div className="jour6-explication-card">
                        <h4><i className="fas fa-code"></i> 1. Reducer</h4>
                        <code>{`function reducer(state, action) {
    switch(action.type) {
        case 'INCREMENT':
            return state + 1;
        case 'DECREMENT':
            return state - 1;
        default:
            return state;
    }
}`}</code>
                        <p>Fonction qui gère les actions</p>
                    </div>
                    
                    <div className="jour6-explication-card">
                        <h4><i className="fas fa-paper-plane"></i> 2. Dispatch</h4>
                        <code>{`dispatch({ type: 'INCREMENT' });
dispatch({ type: 'ADD', payload: 'texte' });`}</code>
                        <p>Envoie une action au reducer</p>
                    </div>
                    
                    <div className="jour6-explication-card">
                        <h4><i className="fas fa-box"></i> 3. Payload</h4>
                        <code>{`{ type: 'ADD', payload: 'Nouvelle tâche' }`}</code>
                        <p>Données supplémentaires pour l'action</p>
                    </div>
                    
                    <div className="jour6-explication-card">
                        <h4><i className="fas fa-sync"></i> 4. useReducer</h4>
                        <code>{`const [state, dispatch] = useReducer(reducer, initialState);`}</code>
                        <p>Hook qui utilise le reducer</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
