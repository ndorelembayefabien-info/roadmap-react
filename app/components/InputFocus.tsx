'use client';

import React, { useRef, useEffect } from 'react';
import './InputFocus.css';

export function InputFocus() {
    // 1️⃣ Créer une référence pour l'input
    const inputRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);

    // 2️⃣ Mettre le focus sur le premier input au montage
    useEffect(() => {
        inputRef.current?.focus();
        console.log('Focus sur le champ nom');
    }, []);

    // 3️⃣ Fonction pour gérer la soumission
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Formulaire soumis');
    };

    return (
        <div className="input-focus">
            <h3 className="input-focus__title">
                <i className="fas fa-mouse-pointer"></i> Formulaire avec focus automatique
            </h3>
            
            <form onSubmit={handleSubmit} className="input-focus__form">
                <div className="input-focus__group">
                    <label>Nom :</label>
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Tape ton nom..."
                        className="input-focus__input"
                    />
                    <p className="input-focus__hint">
                        <i className="fas fa-check-circle"></i> Focus automatique sur ce champ !
                    </p>
                </div>
                
                <div className="input-focus__group">
                    <label>Email :</label>
                    <input
                        ref={emailRef}
                        type="email"
                        placeholder="Tape ton email..."
                        className="input-focus__input"
                    />
                </div>
                
                <button type="submit" className="input-focus__btn">
                    <i className="fas fa-paper-plane"></i> Envoyer
                </button>
            </form>
        </div>
    );
}
