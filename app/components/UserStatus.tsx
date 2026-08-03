'use client';

import { useState } from 'react';
import { useUser } from '../context/UserContext';
import './UserStatus.css';

export function UserStatus() {
    const { user, login, logout } = useUser();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    if (user) {
        return (
            <div className="user-status user-status--connected">
                <div className="user-status__info">
                    <span className="user-status__icon">
                        <i className="fas fa-user-circle"></i>
                    </span>
                    <span className="user-status__name">{user.name}</span>
                    <span className="user-status__email">({user.email})</span>
                </div>
                <button 
                    className="user-status__btn user-status__btn--logout"
                    onClick={logout}
                >
                    <i className="fas fa-sign-out-alt"></i> Se deconnecter
                </button>
            </div>
        );
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name && email) {
            login(name, email);
        }
    };

    return (
        <form className="user-status user-status--form" onSubmit={handleSubmit}>
            <h4><i className="fas fa-lock"></i> Connexion</h4>
            <div className="user-status__fields">
                <input
                    className="user-status__input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nom"
                    required
                />
                <input
                    className="user-status__input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    type="email"
                    required
                />
                <button 
                    className="user-status__btn user-status__btn--login"
                    type="submit"
                >
                    <i className="fas fa-sign-in-alt"></i> Se connecter
                </button>
            </div>
        </form>
    );
}
