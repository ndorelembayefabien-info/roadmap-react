'use client';

import {useState} from 'react';
import './Counter.css';

interface CounterProps{
    initialValue?:number;
    step?:number; // prop qui détermine de combien le compteur doit s'incrémenter ou se décrémenter à chaque clic
    label?:string; // prop qui permet de donner un label(titre) au compteur
}

export function Counter({initialValue = 0, step = 1, label = 'Compteur'}:CounterProps){
    const [count, setCount] = useState<number>(initialValue);
    const increment = () => {
        setCount(count + step);
    };

    const decrement = () =>{
        setCount(count - step);
    };

    const reset = () =>{
        setCount(initialValue);
    };

    return(
        <div className ="counter">
            <h3 className="counter__label">{label}</h3>
            <p className="counter__value">{count}</p>
            <div className="counter__actions">
                <button className="counter__btn counter__btn--decrement" onClick={decrement}>-</button>
                <button className="counter__btn counter__btn--reset" onClick={reset}>Reset</button>
                <button className="counter__btn counter__btn--increment" onClick={increment}>+</button>
            </div>
            <p className="counter__info">Pas de: {step}</p>
        </div> 
    )
}