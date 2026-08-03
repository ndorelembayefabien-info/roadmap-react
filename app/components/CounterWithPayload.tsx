'use client';

import { useReducer, useState } from 'react';
import './CounterWithPayload.css';

// 1️⃣ Définir les types d'actions avec payload
type Action = 
    | { type: 'INCREMENT'; payload: number }
    | { type: 'DECREMENT'; payload: number }
    | { type: 'RESET' };

// 2️⃣ Reducer avec payload
function counterReducer(state: number, action: Action) {
    switch (action.type) {
        case 'INCREMENT':
            return state + action.payload;
        case 'DECREMENT':
            return state - action.payload;
        case 'RESET':
            return 0;
        default:
            return state;
    }
}

export function CounterWithPayload() {
    const [count, dispatch] = useReducer(counterReducer, 0);
    const [step, setStep] = useState<number>(5);

    return (
        <div className="counter-payload">
            <h3 className="counter-payload__title">
                <i className="fas fa-cogs"></i> Compteur avec payload
            </h3>
            
            <p className="counter-payload__value">{count}</p>
            
            <div className="counter-payload__controls">
                <label>
                    Pas d'incrémentation :
                    <input
                        type="number"
                        value={step}
                        onChange={(e) => setStep(Number(e.target.value))}
                        min="1"
                        max="20"
                    />
                </label>
            </div>
            
            <div className="counter-payload__actions">
                <button 
                    className="counter-payload__btn counter-payload__btn--increment"
                    onClick={() => dispatch({ type: 'INCREMENT', payload: step })}
                >
                    <i className="fas fa-plus"></i> +{step}
                </button>
                <button 
                    className="counter-payload__btn counter-payload__btn--decrement"
                    onClick={() => dispatch({ type: 'DECREMENT', payload: step })}
                >
                    <i className="fas fa-minus"></i> -{step}
                </button>
                <button 
                    className="counter-payload__btn counter-payload__btn--reset"
                    onClick={() => dispatch({ type: 'RESET' })}
                >
                    <i className="fas fa-undo"></i> Reset
                </button>
            </div>
            
            <div className="counter-payload__info">
                <p>
                    <i className="fas fa-code"></i> 
                    Actions avec payload: <strong>INCREMENT, DECREMENT</strong>
                </p>
                <p>
                    <i className="fas fa-box"></i> 
                    Payload: <strong>{step}</strong>
                </p>
            </div>
        </div>
    );
}
