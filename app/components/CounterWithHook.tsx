'use client';

import { useCounter } from '../hooks/useCounter';
import './CounterWithHook.css';

export function CounterWithHook() {
    const { count, increment, decrement, reset } = useCounter(0, 1);

    return (
        <div className="counter-hook">
            <h3 className="counter-hook__title">
                <i className="fas fa-calculator"></i> Compteur avec useCounter
            </h3>
            
            <p className="counter-hook__value">{count}</p>
            
            <div className="counter-hook__actions">
                <button className="counter-hook__btn counter-hook__btn--increment" onClick={increment}>
                    <i className="fas fa-plus"></i>
                </button>
                <button className="counter-hook__btn counter-hook__btn--decrement" onClick={decrement}>
                    <i className="fas fa-minus"></i>
                </button>
                <button className="counter-hook__btn counter-hook__btn--reset" onClick={reset}>
                    <i className="fas fa-undo"></i>
                </button>
            </div>
            
            <div className="counter-hook__info">
                <p><i className="fas fa-code"></i> Hook: <strong>useCounter</strong></p>
                <p><i className="fas fa-cog"></i> Pas: 1</p>
            </div>
        </div>
    );
}
