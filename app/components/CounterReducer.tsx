'use client';

import { useReducer } from 'react';
import './CounterReducer.css';

// 1️⃣ Définir le reducer (la logique)
function counterReducer(state: number, action: { type: string }) {
    switch (action.type) {
        case 'INCREMENT':
            return state + 1;
        case 'DECREMENT':
            return state - 1;
        case 'RESET':
            return 0;
        default:
            return state;
    }
}

export function CounterReducer() {
    // 2️⃣ Utiliser useReducer
    const [count, dispatch] = useReducer(counterReducer, 0);

    return (
        <div className="counter-reducer">
            <h3 className="counter-reducer__title">
                <i className="fas fa-calculator"></i> Compteur avec useReducer
            </h3>
            
            <p className="counter-reducer__value">{count}</p>
            
            <div className="counter-reducer__actions">
                <button 
                    className="counter-reducer__btn counter-reducer__btn--increment"
                    onClick={() => dispatch({ type: 'INCREMENT' })}
                >
                    <i className="fas fa-plus"></i> Incrementer
                </button>
                <button 
                    className="counter-reducer__btn counter-reducer__btn--decrement"
                    onClick={() => dispatch({ type: 'DECREMENT' })}
                >
                    <i className="fas fa-minus"></i> Decrementer
                </button>
                <button 
                    className="counter-reducer__btn counter-reducer__btn--reset"
                    onClick={() => dispatch({ type: 'RESET' })}
                >
                    <i className="fas fa-undo"></i> Reset
                </button>
            </div>
            
            <div className="counter-reducer__info">
                <p>
                    <i className="fas fa-code"></i> 
                    Reducer: <strong>counterReducer</strong>
                </p>
                <p>
                    <i className="fas fa-bolt"></i> 
                    Actions: <strong>INCREMENT, DECREMENT, RESET</strong>
                </p>
            </div>
        </div>
    );
}
