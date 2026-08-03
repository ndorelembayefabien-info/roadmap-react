'use client';

import React from "react";
import { useState, useEffect, useRef } from "react";
import './TimerCounter.css';

interface TimerCounterProps {
    initialValue?: number;
    step?: number;
}

export function TimerCounter({ initialValue = 0, step = 1 }: TimerCounterProps) {
    const [count, setCount] = useState<number>(initialValue);
    const [isRunning, setIsRunning] = useState<boolean>(false);
    const [history, setHistory] = useState<number[]>([]);
    
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        console.log('TimerCounter useEffect pour le timer');

        if (isRunning) {
            console.log('Timer demarer');
            timerRef.current = setInterval(() => {
                setCount((prev: number) => prev + step);
            }, 1000);
        } else if (timerRef.current !== null) {
            console.log('Timer arreter');
            clearInterval(timerRef.current);
            timerRef.current = null;
        }

        return () => {
            console.log('Nettoyage du timer');
            if (timerRef.current !== null) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [isRunning, step]);  

    useEffect(() => {
        console.log(`Nouvelle valeur: ${count}`);

        if (count !== initialValue) {
            setHistory((prev: number[]) => {
                const newHistory = [...prev.slice(-10), count];
                return newHistory;
            });
        }
    }, [count, initialValue]);

    useEffect(() => {
        console.log('TimerCounter monté');

        return () => {
            console.log('TimerCounter démonté');
            if (timerRef.current !== null) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, []);

    const handleStart = (): void => setIsRunning(true);
    const handleStop = (): void => {
        setIsRunning(false);
        if (timerRef.current !== null) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    };
    const handleReset = (): void => {
        setIsRunning(false);
        setCount(initialValue);
        setHistory([]);
        if (timerRef.current !== null) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    };

    return (
        <div className="timer-counter">
            <h3 className="timer-counter__title">Timer Counter</h3>

            <p className={`timer-counter__value ${count > 0 ? 'positive' : count < 0 ? 'negative' : ''}`}>
                {count}
            </p>

            <div className="timer-counter__status">
                <span className={`timer-counter__status-dot ${isRunning ? 'running' : 'stopped'}`}></span>
                {isRunning ? 'En cours...' : 'Arrêté'}
            </div>

            <div className="timer-counter__actions">
                {!isRunning ? (
                    <button className="timer-counter__btn timer-counter__btn--start" onClick={handleStart}>
                        Démarrer
                    </button>
                ) : (
                    <button className="timer-counter__btn timer-counter__btn--stop" onClick={handleStop}>
                        Arrêter
                    </button>
                )}
                <button className="timer-counter__btn timer-counter__btn--reset" onClick={handleReset}>
                    Réinitialiser
                </button>
            </div>

            {history.length > 0 && (
                <div className="timer-counter__history">
                    <h4>Historique (10 dernières valeurs)</h4>
                    <ul className="timer-counter__history-list">
                        {history.map((value: number, index: number) => (
                            <li key={index} className="timer-counter__history-item">
                                {value}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}