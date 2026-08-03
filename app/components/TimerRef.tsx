'use client';

import React, { useRef, useState, useEffect } from 'react';
import './TimerRef.css';

export function TimerRef() {
    // États
    const [isRunning, setIsRunning] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [history, setHistory] = useState<number[]>([]);

    // Référence pour le timer (useRef)
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Démarrer le timer
    const startTimer = () => {
        if (!isRunning) {
            timerRef.current = setInterval(() => {
                setSeconds(prev => prev + 1);
            }, 1000);
            setIsRunning(true);
            console.log('Timer demarre');
        }
    };

    // Arrêter le timer
    const stopTimer = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
            setIsRunning(false);
            console.log('Timer arrete');
            
            // Ajouter la valeur à l'historique
            if (seconds > 0) {
                setHistory(prev => [...prev, seconds]);
            }
        }
    };

    // Réinitialiser
    const resetTimer = () => {
        stopTimer();
        setSeconds(0);
        console.log('Timer reinitialise');
    };

    // Nettoyer le timer au démontage
    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
                console.log('Timer nettoye');
            }
        };
    }, []);

    // Formater le temps
    const formatTime = (sec: number): string => {
        const minutes = Math.floor(sec / 60);
        const secondsRemain = sec % 60;
        return `${minutes}:${secondsRemain.toString().padStart(2, '0')}`;
    };

    return (
        <div className="timer-ref">
            <h3 className="timer-ref__title">
                <i className="fas fa-clock"></i> Timer avec useRef
            </h3>
            
            <div className="timer-ref__display">
                <span className="timer-ref__time">{formatTime(seconds)}</span>
                <span className="timer-ref__status">
                    {isRunning ? <><i className="fas fa-play"></i> En cours</> : <><i className="fas fa-pause"></i> Arrete</>}
                </span>
            </div>
            
            <div className="timer-ref__actions">
                <button 
                    className="timer-ref__btn timer-ref__btn--start"
                    onClick={startTimer}
                    disabled={isRunning}
                >
                    <i className="fas fa-play"></i> Demarrer
                </button>
                <button 
                    className="timer-ref__btn timer-ref__btn--stop"
                    onClick={stopTimer}
                    disabled={!isRunning}
                >
                    <i className="fas fa-stop"></i> Arreter
                </button>
                <button 
                    className="timer-ref__btn timer-ref__btn--reset"
                    onClick={resetTimer}
                >
                    <i className="fas fa-undo"></i> Reinitialiser
                </button>
            </div>
            
            {history.length > 0 && (
                <div className="timer-ref__history">
                    <h4><i className="fas fa-history"></i> Historique des arrets</h4>
                    <ul className="timer-ref__history-list">
                        {history.map((value, index) => (
                            <li key={index} className="timer-ref__history-item">
                                {formatTime(value)}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            
            <div className="timer-ref__info">
                <p><i className="fas fa-info-circle"></i> Le timer est stocke avec <strong>useRef</strong></p>
                <p><i className="fas fa-info-circle"></i> Le timer ne declenche pas de re-render</p>
            </div>
        </div>
    );
}
