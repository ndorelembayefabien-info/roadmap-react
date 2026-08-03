'use client';

import { useCounter } from '../hooks/useCounter';
import './CounterWithHook2.css';

export function CounterWithHook2() {
    // ✅ Réutilisation du même hook avec des paramètres différents
    const { count, increment, decrement, reset } = useCounter(10, 5);

    return (
        <div className="counter-hook2">
            <h3 className="counter-hook2__title">
                <i className="fas fa-calculator"></i> Compteur avec useCounter
            </h3>
            
            <p className="counter-hook2__value">{count}</p>
            
            <div className="counter-hook2__actions">
                <button className="counter-hook2__btn counter-hook2__btn--increment" onClick={increment}>
                    <i className="fas fa-plus"></i>
                </button>
                <button className="counter-hook2__btn counter-hook2__btn--decrement" onClick={decrement}>
                    <i className="fas fa-minus"></i>
                </button>
                <button className="counter-hook2__btn counter-hook2__btn--reset" onClick={reset}>
                    <i className="fas fa-undo"></i>
                </button>
            </div>
            
            <div className="counter-hook2__info">
                <p><i className="fas fa-code"></i> Hook: <strong>useCounter</strong></p>
                <p><i className="fas fa-cog"></i> Pas: 5 (départ: 10)</p>
            </div>
        </div>
    );
}
